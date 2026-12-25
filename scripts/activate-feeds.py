"""One-time activation for the public rgntweb VM. Run locally on that VM with sudo."""
import fcntl
import json
import os
from pathlib import Path
import re
import secrets
import subprocess
import tempfile

root = Path("/opt/rgntweb")
shared = root / "shared"
vm = shared / "vm.env"
keys = {"RGS_JOBS_FEED_TOKEN": "EMPSURE_FEED_TOKEN",
        "RGS_INSIGHTS_FEED_TOKEN": "EMPSURE_INSIGHTS_FEED_TOKEN"}
containers = ["rgntweb-api-1", "rgntweb-rgs-1"]


def check(ok, hint):
    if not ok:
        raise SystemExit("Stopped: " + hint)


def run(*args, env=None):
    result = subprocess.run(args, capture_output=True, text=True, timeout=300, env=env)
    check(result.returncode == 0, "failed " + args[1] + " operation. No secret output shown.")
    return result.stdout


def write(path, data):
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as f:
        f.write(data)
        f.flush()
        os.fsync(f.fileno())
    os.replace(f.name, path)


probe = r"""
(async () => {
  const env = process.env;
  for (const [name, path, key] of [
    ["jobs", "vacancies", env.EMPSURE_FEED_TOKEN],
    ["articles", "insights", env.EMPSURE_INSIGHTS_FEED_TOKEN]
  ]) {
    if (!key || key.length < 32) process.exit(1);
    const r = await fetch("https://portal.rgsin.com/api/public/rgs-" + path,
      {redirect:"error", headers:{Authorization:"Bearer " + key},signal:AbortSignal.timeout(8000)});
    if (r.status !== 200 || !r.headers.get("cache-control")?.includes("no-store")) process.exit(1);
    const rows = (await r.json())[name];
    if (!Array.isArray(rows)) process.exit(1);
    console.log(name + " authenticated, public entries: " + rows.length);
  }
})().catch(() => process.exit(1));
"""


def activate():
    check(os.geteuid() == 0, "use sudo on rgntweb")
    os.umask(0o077)
    os.chdir(root)
    lock = (shared / "deploy.lock").open("a")
    fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
    check(not (shared / "rollout-in-progress").exists(), "finish the current rollout")
    release = (root / "current").resolve(strict=True)
    folder = release / "portal/deploy/vm"
    overlay = folder / "public.yml"
    check(release.parent == root / "releases" and (shared / "edge-ip").is_file(), "expected a public release")
    check(vm.stat().st_mode & 0o077 == 0 and all(
        p.is_file() and not p.is_symlink() and p.stat().st_uid == 0 for p in (vm, overlay)),
        "verify configuration permissions")
    files = [release / "portal/docker-compose.production.yml", folder / "stack.yml",
             overlay, folder / "pitr.yml", folder / "centre.yml", folder / "rgs-contact.yml"]
    before = {p: p.read_bytes() for p in (vm, overlay)}
    check(not re.search(rb"(?m)^  rgs\s*:", before[overlay]), "public.yml already has an RGS override")
    for key in keys:
        check(not re.search(r"(?m)^\s*(?:export\s+)?" + key + r"\s*=", before[vm].decode()),
              key + " already configured. Preserve the existing key.")
    installed = json.loads((shared / "installed.json").read_text())
    rev = json.loads((release / "revisions.json").read_text())
    live = json.loads(run("docker", "inspect", *containers))
    actual = {}
    for name, container in zip(("api", "rgs"), live):
        config = container["Config"]
        labels = config["Labels"]
        check(labels["com.docker.compose.project"] == "rgntweb" and
              labels["com.docker.compose.service"] == name and
              container["State"]["Health"]["Status"] == "healthy", name + " must be healthy")
        if name == "rgs":
            check(labels["com.docker.compose.project.config_files"] == ",".join(map(str, files)),
                  "the VM overlay list has changed")
        actual[name] = dict(v.split("=", 1) for v in config["Env"])
        check(not any(actual[name].get(k) for k in (*keys, *keys.values(), "EMPSURE_PUBLIC_JOBS_URL")),
              name + " already has feed credentials")
    apps = ("portal", "rgs", "marketing")
    os.environ.update(VM_TAG="-".join(rev[n][:10] for n in apps),
                      RGS_REVISION=installed["rgs"]["sha"],
                      EDGE_IP=(shared / "edge-ip").read_text().strip(),
                      RGS_CONTACT_LIMIT=actual["rgs"]["CONTACT_DAILY_LIMIT"])
    for app in apps:
        os.environ[app.upper() + "_TAG"] = installed[app]["tag"]
    compose = ["docker", "compose", "-p", "rgntweb", "--env-file", str(vm)]
    for file in files:
        compose.extend(["-f", str(file)])
    def model(fileset=compose, env=None):
        return json.loads(run(*fileset, "config", "--format", "json", env=env))["services"]

    original = model()
    for name, container in zip(("api", "rgs"), live):
        image = original[name]["image"]
        check(image == container["Config"]["Image"] and
              run("docker", "image", "inspect", "-f", "{{.Id}}", image).strip() == container["Image"],
              "image mismatch for " + name)
        for k, v in original[name]["environment"].items():
            check((actual[name].get(k) or "") == (v or ""), "unexpected configuration change in " + name + " " + k)
    backup = Path(tempfile.mkdtemp(prefix="before-rgs-feeds-", dir=shared))
    for p, data in before.items():
        write(backup / p.name, data)
    print("Private recovery copies:", backup, flush=True)
    tokens = {k: secrets.token_hex(32) for k in keys}
    mapping = "\n  rgs:\n    environment:\n" + "".join(
        '      ' + target + ': "${' + k + ':-}"\n' for k, target in keys.items())
    settings = "\n" + "".join(k + "=" + value + "\n" for k, value in tokens.items())
    header = re.compile(rb"(?m)^services:[ \t]*\r?$")
    check(len(header.findall(before[overlay])) == 1, "expected a single services section")
    updated = header.sub(lambda m: m.group() + mapping.encode(), before[overlay])
    candidate = backup / "preview.yml"
    write(candidate, updated)
    for k, target in keys.items():
        original["api"]["environment"][k] = tokens[k]
        original["rgs"]["environment"][target] = tokens[k]
    preview = [str(candidate) if arg == str(overlay) else arg for arg in compose]
    check(model(preview, {**os.environ, **tokens}) == original, "unexpected changes in Compose preview")
    print("Docker validated the two feed settings. No other services change.", flush=True)
    up = [*compose, "up", "-d", "--no-deps", "--no-build", "--pull", "never",
          "--wait", "--wait-timeout", "180"]
    changed = []
    try:
        write(vm, before[vm] + settings.encode())
        write(overlay, updated)
        check(model() == original, "expected only two credentials for API and website")
        for name in ("api", "rgs"):
            print("Applying settings to", name, flush=True)
            changed.append(name)
            run(*up, name)
        print(run("docker", "exec", containers[1], "node", "-e", probe).strip())
    except BaseException:
        print("Restoring previous configuration.", flush=True)
        for p, data in before.items():
            write(p, data)
        if changed:
            run(*up, *changed)
        print("Previous configuration restored.")
        raise
    print("Both EmpSure feeds are authenticated. Check website publication separately.")


if __name__ == "__main__":
    try:
        activate()
    except BlockingIOError:
        raise SystemExit("Another deployment is active. Retry when it finishes.")
    except Exception as exc:
        raise SystemExit("Stopped: " + type(exc).__name__ + ". Check the VM deployment state.")
