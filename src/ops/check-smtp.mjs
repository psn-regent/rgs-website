// Run in the website service environment. No email or raw SMTP errors are emitted.
import { mailTransport, readMailSettings } from "../lib/smtp.ts";
import { protectionSettings } from "../lib/turnstile.ts";

const settings = readMailSettings();
if (!settings.success) {
  const fields = settings.error.issues.map((issue) => String(issue.path[0]));
  console.error(
    "Missing or invalid SMTP settings for " + fields.join(", ") + ".",
  );
  process.exitCode = 1;
} else {
  const transport = mailTransport(settings.data);
  try {
    await transport.verify();
    console.log("SMTP connection, TLS and login verified. No email was sent.");
  } catch (error) {
    const reason = {
      EAUTH:
        "Check the service account and permission to use authenticated SMTP.",
      EDNS: "Check the Exchange hostname and the VM DNS resolver.",
      ETIMEDOUT: "Check the SMTP port, routing and firewall.",
      ECONNECTION: "Check the Exchange client connector and port.",
      ETLS: "Check STARTTLS, the certificate hostname and trusted CA chain.",
      ESOCKET: "Check network access and certificate trust.",
    }[error.code];
    console.error(
      reason || "SMTP verification failed. Check the Exchange connector logs.",
    );
    process.exitCode = 1;
  } finally {
    transport.close();
  }
}

if (!protectionSettings()) {
  console.error(
    "Check CONTACT_ORIGIN, TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY before enabling the form.",
  );
  process.exitCode = 1;
} else {
  console.log(
    "Turnstile configuration present. Verify the widget on the public host.",
  );
}
