"""One-time, root-only rgntweb change. Run after the protected RGS image goes live."""
import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile

root = Path("/opt/rgntweb")
shared = root / "shared"
config = Path("/etc/rgs-website/contact.env")
before_hash = "ef3b09009eac8a9102774038c713f94834a1052d783823ba12bc8a0db3cc04e1"
after_hash = "5916c9f4daba777aea4b4c8f3ee2863cd9c615dfd6ba9b4dea33ac43c2eae30a"
compose_hash = "09826f3de99756cbce12de3998540415f5b70fcdc8e1387d110fa08b3b628e98"


def check(condition, hint):
    if not condition:
        raise SystemExit("Stopped. " + hint)


def digest(data):
    return hashlib.sha256(data).hexdigest()


def run(*args, data=None):
    # Never echo the environment, Docker configuration or command stderr.
    result = subprocess.run(args, input=data, capture_output=True, timeout=240)
    check(result.returncode == 0, "Check " + args[0] + " and RGS container health.")
    return result.stdout


def write(path, data, mode):
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as temp:
        os.fchmod(temp.fileno(), mode)
        temp.write(data)
        temp.flush()
        os.fsync(temp.fileno())
    os.replace(temp.name, path)


def candidate(manager, settings):
    check(digest(manager) == before_hash, "Unexpected deployment script. Keep the existing settings.")
    check(len(re.findall(rb"(?m)^CONTACT_DAILY_LIMIT=", settings)) == 1 and
          re.search(rb"(?m)^CONTACT_DAILY_LIMIT=10$", settings), "Expected one active cap of 10.")
    script = manager.replace(b"^([1-9]|10)$", b"^([1-9]|[1-4][0-9]|50)$")
    check(digest(script) == after_hash, "Unexpected patch.")
    run("bash", "-n", data=script)
    return script, re.sub(rb"(?m)^CONTACT_DAILY_LIMIT=10$", b"CONTACT_DAILY_LIMIT=50", settings)


def active_limit():
    return run("docker", "exec", "rgntweb-rgs-1", "node", "-p",
               "process.env.CONTACT_DAILY_LIMIT").strip()


def verify(limit):
    check(active_limit() == limit, "Unexpected running cap.")
    status = run("curl", "-fsS", "--retry", "3", "--retry-connrefused", "--max-time", "8",
                 "-H", "Host: website.rgsin.com", "http://127.0.0.1:8082/api/contact")
    check(json.loads(status).get("available") is True, "Contact readiness failed.")


def main(revision):
    check(os.geteuid() == 0 and re.fullmatch("[0-9a-f]{40}", revision), "Use sudo and the released commit.")
    os.umask(0o077)
    os.chdir(root)
    pull = (shared / "pull.lock").open("a")
    fcntl.flock(pull, fcntl.LOCK_EX | fcntl.LOCK_NB)
    deploy = (shared / "deploy.lock").open("a")
    fcntl.flock(deploy, fcntl.LOCK_EX | fcntl.LOCK_NB)
    release = (root / "current").resolve(strict=True)
    check(release.parent == root / "releases" and (shared / "edge-ip").is_file() and
          (shared / "rgs-contact.configured").is_file() and not (shared / "rollout-in-progress").exists(),
          "Check the active public release and contact setup.")
    vm = release / "portal/deploy/vm"
    manage = vm / "manage.sh"
    overlay = vm / "rgs-contact.yml"
    check(all(p.is_file() and not p.is_symlink() and p.stat().st_uid == 0
              for p in (config, manage, overlay)), "Check file ownership.")
    check(config.stat().st_mode & 0o777 == 0o600 and digest(overlay.read_bytes()) == compose_hash,
          "Check contact file permissions or changed overlay.")
    installed = json.loads((shared / "installed.json").read_bytes())["rgs"]
    image = run("docker", "inspect", "-f", "{{.Config.Image}}", "rgntweb-rgs-1").decode().strip()
    check(installed["sha"] == installed["tag"] == revision and image == "rgntweb-rgs:" + revision,
          "Expected the new protected RGS release. Check the deployed revision first.")
    manager, settings = manage.read_bytes(), config.read_bytes()
    if digest(manager) == after_hash and re.search(rb"(?m)^CONTACT_DAILY_LIMIT=50$", settings):
        verify(b"50")
        print("Already active. Daily cap 50. No restart.")
        return
    check(active_limit() == b"10", "Running limit differs from 10.")
    script, updated = candidate(manager, settings)
    backup = Path(tempfile.mkdtemp(prefix="before-rgs-50-", dir=shared))
    write(backup / "manage.sh", manager, 0o700)
    write(backup / "contact.env", settings, 0o600)
    print("Private recovery copies:", backup, flush=True)

    # Hold the pull lock throughout. The reviewed rgs-configure action obtains
    # deploy.lock itself and recreates just rgs with --no-deps --no-build.
    try:
        write(manage, script, 0o700)
        write(config, updated, 0o600)
        fcntl.flock(deploy, fcntl.LOCK_UN)
        run("bash", str(manage), "rgs-configure")
        verify(b"50")
    except BaseException:
        print("Activation failed. Restoring previous settings.", flush=True)
        fcntl.flock(deploy, fcntl.LOCK_EX)
        write(manage, manager, 0o700)
        write(config, settings, 0o600)
        fcntl.flock(deploy, fcntl.LOCK_UN)
        run("bash", str(manage), "rgs-configure")
        check(active_limit() == b"10", "Check the restored RGS container.")
        print("Previous settings restored. Daily cap 10.")
        raise
    print("RGS form available. Daily cap 50. Existing usage preserved. No email sent.")


if __name__ == "__main__":
    try:
        main(sys.argv[1] if len(sys.argv) == 2 else "")
    except BlockingIOError:
        raise SystemExit("A deployment check is running. Retry shortly.")
    except Exception as exc:
        raise SystemExit("Stopped. " + type(exc).__name__ + ". Check RGS configuration and health.")
