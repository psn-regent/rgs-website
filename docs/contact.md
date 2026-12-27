# RGS contact form on rgntweb

The Next.js endpoint at `/api/contact` uses Cloudflare Turnstile and [Brevo’s transactional email API](https://developers.brevo.com/docs/send-a-transactional-email). It sends one plain-text message to one shared inbox per accepted enquiry. Replies go to the visitor. The form sends no automatic replies and adds nobody to a marketing list.

## Provision a replacement or new installation

1. In Brevo, [check the sender](https://help.brevo.com/hc/en-us/articles/208836149-Create-a-new-sender-From-name-and-From-email). Add `contact-form@rgsin.com` under the authenticated domain or use an existing verified sender in `BREVO_SENDER_EMAIL`. Confirm the receiving inbox is `hello@rgsin.com`.
2. When the VM is ready, go to **Settings → SMTP & API → API Keys & MCP → Generate API key**. Name the [new key](https://help.brevo.com/hc/en-us/articles/40159485019794-Create-and-manage-your-API-keys) **RGS website contact form**. Choose **Restricted** and give only **Transactional email** the [All permission](https://help.brevo.com/hc/en-us/articles/40158277171474-About-API-key-permissions) required for sends. Leave other resources at **None**. This permission also covers other transactional email operations on the shared account. Keep the EmpSure key separate and unchanged.
3. Create a [Managed Turnstile widget](https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/) for the exact website hostname. Leave pre-clearance off. Use the canonical public HTTPS origin for `CONTACT_ORIGIN` and redirect aliases to it.
4. On the VM, use a root-owned file with mode `0600` at `/etc/rgs-website/contact.env`. Edit it privately with `sudoedit /etc/rgs-website/contact.env`. Paste the website key after `BREVO_API_KEY=` and save. Keep keys out of chat, shell commands, logs, source control, build arguments, images and client-side code.

Use [.env.example](../.env.example) from the repository as a template. The VM archive excludes environment files.

```dotenv
CONTACT_ORIGIN=
TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
BREVO_API_KEY=
BREVO_SENDER_EMAIL=contact-form@rgsin.com
CONTACT_TO=hello@rgsin.com
CONTACT_DAILY_LIMIT=50
CONTACT_QUOTA_DIR=/var/lib/rgs-website/contact
```

## VM configuration

- Supply the protected file through the RGS website service’s Compose `env_file`. Create a dedicated persistent volume or bind mount at `CONTACT_QUOTA_DIR` writable by the app user. Use the same directory for all workers and releases on this VM. Keep it outside the web root. An empty replacement volume resets the budget. Do not enable a separate copy of the form with its own budget.
- Keep the Node port private. Preserve Host, forward the HTTPS scheme, overwrite `X-Real-IP` with the trusted client address and accept forwarded client IPs only from trusted proxies. Disable caching for `/api/contact`. Regent's Next.js Proxy rate-limits contact POSTs before the route runs. The shared Caddy server supplies the client address.
- Allow DNS and outbound HTTPS to `api.brevo.com` and `challenges.cloudflare.com`. If Brevo restricts source IPs, authorise the VM’s outbound IP. Allow the [Turnstile script and frame](https://developers.cloudflare.com/turnstile/reference/content-security-policy/) on the contact page.
- Recreate just the RGS website container to pick up changed environment variables. No image rebuild is needed. Check `GET /api/contact` from the public host. It returns only `available` and, when enabled, the public site key. This checks local readiness and remaining capacity. It does not validate remote credentials.
- Submit one non-sensitive test on the public form when ready. Confirm receipt in the shared inbox and check Reply-To. A Brevo message ID means the request was accepted. Check delivery separately.

## Confirmed VM upgrade from 10 to 50

The VM operator confirmed the 50-attempt cap, retained usage and form readiness after the one-time migration. Do not replay it on the upgraded host. Use [chapter 12](handbook.md#12-operate-the-contact-service) for current read-only checks and settings changes and [chapter 13](handbook.md#13-monitor-usage-and-respond-to-abuse) for the seven-day report.

The previous VM script treated values above 10 as zero. The one-time migration used `scripts/raise-contact-limit.py`, supplied separately to the host because the website package excludes scripts. It checked both pinned files and the running image against the expected release, saved private recovery copies, changed the host limit and recreated only RGS through `rgs-configure`. Keep the backups private. A later rollback to an old website build requires lowering the cap to 10 first.

For subsequent changes on the upgraded host, use `sudoedit /etc/rgs-website/contact.env` to edit just the daily limit and run `sudo bash /opt/rgntweb/current/portal/deploy/vm/manage.sh rgs-configure`. Existing reservations count towards any new limit.

## Contact protection and monitoring

- Next.js Proxy allows 20 contact POSTs per address and 120 overall per rolling minute before parsing or external calls. After Turnstile, the handler allows five per address and 60 overall per rolling ten minutes. Both sets of counters are per process. They rely on Caddy overwriting X-Real-IP. The Caddy binary needs no new module.
- After validation, a sender gets three send attempts per rolling hour. Matching messages from the same address within 30 minutes are suppressed, including concurrent requests and ambiguous timeouts. An explicit provider rejection permits a retry within the remaining allowance. Different visitors can use the same brief. The website stores only temporary keyed fingerprints, times and empty lock directories for these checks. Expired fingerprints are removed on subsequent send attempts. Rotating the Turnstile secret changes the fingerprints, without resetting the UTC budget.
- Timing relative to the verified Turnstile challenge and a small local disposable-domain list are weak signals. The filter also considers links, repeated phrases and common sales pitches. A block requires repeated or promotional wording and a combined score of at least five. Review false positives before adjusting the list or thresholds in `src/lib/contact-spam.ts`.
- The private quota directory contains a daily counter file with only counts and fixed categories. Signal counts overlap with send outcomes. The `sent` count records Brevo acceptance. The `delivery` category means a send could not be confirmed. Proxy rejections are batched every five seconds and may be undercounted during restarts. The first event each day removes reports older than seven days.

Read today's totals on rgntweb without opening credentials or message data.

```bash
sudo awk '{sum[$2]+=$1} END {for (item in sum) print item, sum[item]}' "/var/lib/rgs-website/contact/rgs-events-$(date -u +%F)" | sort
```

The file appears on the first submission or rejection of the UTC day.

## Protect the shared allowance

- The website allows at most **50 website API send attempts per UTC calendar day**. Use a value from 1 to 50 to lower or restore the limit. This counts attempts, including timeouts and provider failures, and never retries automatically. Brevo and EmpSure usage are independent of this local counter. The cap does not reserve account credits or guarantee a spam detection rate.
- Only an enquiry that passes validation, Turnstile, spam scoring, email domain checks and limits can consume a slot. Each slot is an empty file named by date and number, created exclusively before calling Brevo. On the first reservation each day the server removes markers older than seven days. No enquiry text, addresses or tokens are saved there.
- Missing settings, an unavailable directory or a full budget leave **Copy message** available. To stop delivery, set `CONTACT_DAILY_LIMIT=0` and recreate just the website container. For an immediate provider-side stop, deactivate only the website API key in Brevo.
- For the first week, check [Transactional → Logs](https://help.brevo.com/hc/en-us/articles/360021533839-Manage-your-transactional-logs-and-email-previews) using the tag `rgs-contact`. Count unique messages, since one message can generate several events. Compare these with genuine enquiries in the shared inbox and check the account’s remaining daily credits.

## Troubleshooting

- **403 or 503**. Check the HTTPS origin, widget hostname, keys, DNS, budget and directory permissions. The server [verifies each Turnstile token](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) for the hostname and `contact` action. Expired or blocked challenges allow retry or copying the draft.
- **422**. The email domain cannot receive mail. DNS checks cannot establish ownership or existence of an individual mailbox.
- **429**. A rate limit was reached. Check the category for proxy, address or overall limits. A 409 indicates an identical or concurrent send. A 422 may also indicate a content review.
- **502**. Check the website key, expiry, permissions, sender, allowlisted IPs, account credits and Brevo logs. Do not expose request bodies, keys or provider errors.

For local tests, run `npm test -- tests/contact.spec.ts tests/contact-protection.spec.ts` after a production build. The tests simulate Turnstile and Brevo, exercise concurrent reservations and need no real credentials.
