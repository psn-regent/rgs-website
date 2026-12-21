# Contact email setup

The Contact page sends enquiries to one shared inbox over authenticated SMTP. The Next.js function runs in the London deployment. It uses no Brevo credentials, database or staff sign-in.

## Activate production

1. In the RGS website project on Vercel, open **Settings → Environment Variables**. Select **Production**. Use the names in [.env.example](../.env.example) and enter the values privately. Mark the password sensitive. Keep real credentials out of chat, Git, browser code, screenshots and the htdocs directory.
2. Use a dedicated SMTP account with permission to send from the configured address. Ask the mail administrator for an SMTP or app password if the provider requires one. The connection uses username and password authentication. An OAuth-only account needs a different transport configuration.
3. Run [Website CI and production](https://github.com/psn-regent/rgs-website/actions/workflows/website.yml) on `main`. [Vercel environment changes](https://vercel.com/docs/environment-variables/managing-environment-variables) apply to new deployments.
4. Visit [Contact](https://website.rgsin.com/contact) in a browser. With the correct settings present you should see **Send message**. Send a non-sensitive test from an address you control and confirm receipt in the shared inbox. Check the subject, sender and Reply-To before treating the service as operational.

| Variable | Value |
| --- | --- |
| `SMTP_HOST` | Your provider’s SMTP hostname, without a protocol or port |
| `SMTP_PORT` | `587` for required STARTTLS (default) or `465` for TLS from connection start |
| `SMTP_USER` | SMTP login, usually the sending mailbox address |
| `SMTP_PASSWORD` | Password for this SMTP login |
| `SMTP_FROM` | Optional authorised sender address. Defaults to `SMTP_USER` if it is an email address |
| `CONTACT_TO` | Optional single shared inbox. Defaults to the public address in `src/content/site.ts`, currently `hello@rgsin.com` |

## Delivery and protection

- `GET /api/contact` reports only whether the configuration is complete. It never authenticates to the mail server. While configuration is missing the page offers **Copy message** and the public contact address. To disable delivery, remove the production SMTP password and redeploy.
- `POST /api/contact` accepts same-origin JSON, checks a hidden trap field and validates the name, address, approved topic and message. It accepts 10–2,000 message characters. No user can set a recipient, supply an attachment or trigger an automatic reply.
- [Vercel BotID Basic](https://vercel.com/docs/botid) runs an invisible check for contact submissions. Both sides explicitly request Basic. Production blocks submissions if verification fails or is bypassed. If every attempt fails verification, check the Vercel project’s BotID and OIDC settings and whether the browser blocks the challenge script.
- After verification, each running function instance allows five attempts per IP address and 60 total per ten-minute window. Restarts and multiple instances can reset or split counters. For a shared limit across instances, apply a Vercel Firewall rate limit to POST requests on this path.
- The server checks the email domain for mail routing and recognises domains that explicitly decline mail. It cannot verify a particular mailbox or its owner. A temporary DNS failure asks the visitor to retry.
- The server waits for the SMTP relay to accept the message. Check the provider’s delivery logs and the shared inbox’s junk folder for later filtering. Reply-To uses the visitor’s address. Avoid logging the request body, SMTP credentials or raw provider errors.

## Local testing

Run the standard test suite with no mail credentials. Browser tests simulate the delivery responses. For a local integration test, use a private checkout outside htdocs, an ignored `.env.local`, a trusted TLS test mail server and `npm run dev` on loopback. BotID uses development behaviour locally. A production build needs Vercel verification for real submissions.
