# Set up the RGS contact form on the VM

The Next.js server handles `/api/contact`. It checks Cloudflare Turnstile before submitting mail directly to on-premises Exchange. No database or email API is required. Until both services are configured, visitors can copy their message and email the public inbox.

## 1. Prepare Exchange

- [Create a dedicated user mailbox](https://learn.microsoft.com/en-us/exchange/recipients/create-user-mailboxes) for `contact-form@rgsin.com`. Confirm that `hello@rgsin.com` receives internal mail.
- Ask the Exchange administrator for the DNS name on the SMTP certificate and the account’s login name. Allow the website VM to reach the [Client Frontend receive connector](https://learn.microsoft.com/en-us/exchange/mail-flow/connectors/receive-connectors) on TCP 587 over a private route. Require STARTTLS and allow authenticated submission for this account. Keep anonymous relay disabled.
- The app requires TLS 1.2 or newer and checks the certificate. If Exchange uses an internal CA, install the trust chain or set `NODE_EXTRA_CA_CERTS` to the absolute path of its public PEM certificate bundle before starting Node. Keep certificate checks enabled.
- Use the mailbox’s own identity to send. If the authenticated account is different, the administrator must grant the appropriate Send As permission. Where possible, restrict this sender to the shared inbox through an Exchange mail flow rule.

## 2. Create a Turnstile widget

In the [Cloudflare dashboard](https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/), add a **Managed** widget on the [free plan](https://developers.cloudflare.com/turnstile/plans/). Add the exact public website hostname without a scheme, port or path. No DNS or CDN change is required. Leave pre-clearance off. Save the site key and secret key separately.

The browser displays a challenge only when interaction is needed. The server [validates each token](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) for the configured hostname and the `contact` action. Tokens expire after five minutes and can be used once. A retry obtains a fresh token. The server sends the token and secret to Cloudflare, without the enquiry text.

## 3. Configure the website service

Use [.env.example](../.env.example) from the repository as a template. The VM archive excludes environment files. Set these values at runtime for the RGS service only, using a secret store or a protected file outside the checkout and web root, such as `/etc/rgs-website/contact.env`. Restrict access to the service and its administrator. Keep real values out of Git, chat, browser bundles, screenshots and logs.

```dotenv
CONTACT_ORIGIN=
TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=contact-form@rgsin.com
SMTP_PASSWORD=
SMTP_FROM=contact-form@rgsin.com
CONTACT_TO=hello@rgsin.com
```

- Fill in `CONTACT_ORIGIN` with the canonical HTTPS origin, for example `https://www.example.org`. Redirect other aliases to this origin. The server checks the request host and the browser’s Origin header.
- Fill in both widget keys. Only the public site key reaches the browser. Cloudflare test keys are rejected.
- Set `SMTP_HOST` to the Exchange DNS name without a scheme or port. Set `SMTP_USER` to the actual login if different and enter the password privately using the service manager’s quoting rules. The visitor’s address is used only for Reply-To.
- Bind Next.js to loopback or a private interface accessible only from the trusted proxy. Preserve the public Host, forward the HTTPS scheme and **overwrite** `X-Real-IP` with the client address at the proxy. If a load balancer sits in front, trust forwarded IPs only from that balancer. Missing or invalid addresses share one limit.
- Disable caching for `/api/contact`. Rate-limit POST requests at the proxy before they reach Node. Allow DNS, outbound HTTPS to `challenges.cloudflare.com` and the private SMTP connection. If the site uses a content security policy, allow the [Turnstile script and frame](https://developers.cloudflare.com/turnstile/reference/content-security-policy/) on the contact page.

## 4. Verify and enable

From the deployed source directory on Node 24, with dependencies installed and the website service environment loaded, run the following check.

```sh
node src/ops/check-smtp.mjs
```

For a protected Node-compatible environment file, use `node --env-file=/etc/rgs-website/contact.env src/ops/check-smtp.mjs`. The check verifies the SMTP connection, TLS and login **without sending mail**. It checks Turnstile settings locally. It cannot verify the widget keys, permission to send or final inbox delivery.

1. Restart the RGS website service with the new settings. No rebuild is required for these variables.
2. Check `GET /api/contact` on the canonical HTTPS host. A ready configuration returns `available: true` and a public `siteKey`. This endpoint makes no SMTP connection.
3. Visit `/contact` and send one non-sensitive test using an address you control. Confirm receipt in the shared inbox, the From address and the visitor’s Reply-To. SMTP acceptance alone does not confirm inbox delivery.
4. To pause direct sending, remove `SMTP_PASSWORD` from the service environment and restart the service. Check that the page offers **Copy message**.

## Troubleshooting and limits

- **Unavailable**. Check the public hostname, proxy headers and runtime variables. If the widget is blocked or times out, the visitor can retry or copy their draft.
- **403 or 503**. Check the origin, widget hostname, keys and access to the verification service. Failed checks block delivery. Temporary DNS problems can also return 503.
- **422**. The email domain cannot receive mail. DNS checks cannot confirm that a particular mailbox exists or belongs to the visitor.
- **429**. Each Node process allows five verified attempts per IP and 60 total per ten-minute window. Restarts reset these counters and multiple instances have separate limits.
- **502**. Check the SMTP diagnostic, connector logs, sender permission and recipient. Avoid logging form contents, tokens, credentials or raw SMTP errors.

The server also checks a hidden trap field, approved topics, a 16 KiB request limit and 10–2,000 message characters. Visitors cannot set the recipient, add attachments or trigger an automatic reply. Run `npm test -- tests/contact.spec.ts` after a production build for simulated browser and server checks without real credentials.
