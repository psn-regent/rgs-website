# Regent Global Services website

The public site uses Next.js App Router, TypeScript, Tailwind, Framer Motion and GSAP. Fonts and artwork are local. The public pages do not load trackers or third-party font scripts. Service examples are illustrative. No client names, proposal documents, negotiated targets, testimonials or client counts are needed to run this site.

## GitHub and Vercel

Use [psn-regent/rgs-website](https://github.com/psn-regent/rgs-website) as the shared source. Start work with `git pull --ff-only` and push verified changes to the repository. The [website workflow](https://github.com/psn-regent/rgs-website/actions/workflows/website.yml) tests pull requests and main. Only the current main revision can deploy after passing its checks. To redeploy, run the workflow on main.

GitHub Actions uses a project-specific `VERCEL_TOKEN` secret and the repository variables `VERCEL_ORG_ID`, `VERCEL_TEAM_SLUG`, `VERCEL_PROJECT_ID` and `VERCEL_PRODUCTION_URL`. Keep the token private. Rotate it in Vercel and update the Actions secret before it expires. Git-based automatic deployments in Vercel are disabled to keep the release behind the GitHub checks. The production job sends the tested source revision to Vercel for a clean build and verifies public pages against the revision header.

On Vercel, staff sign-in and publishing are enabled only when the server has a dedicated `RGS_DATABASE_URL`. Built-in articles and the optional EmpSure feed also work without this database. Follow the [production publishing guide](docs/publishing.md) to initialise storage before deploying. Never upload a local database. The intended canonical domain remains www.rgsin.com. Attach it separately when ready.

## Local preview

Use Node.js 24.x with npm. Run these commands in the project folder.

```powershell
npm.cmd ci
npm.cmd run dev
```

The default development URL is [http://127.0.0.1:3210](http://127.0.0.1:3210). To use port 3211, run `npm.cmd run dev -- -p 3211`. The copy in `C:\xampp\htdocs\rgs-website` runs directly with Next.js. Apache does not run the app. The included .htaccess denies Apache access to its source. Keep that protection in place and verify the server honours it. Keep private storage outside htdocs.

## Verification

```powershell
npm.cmd run typecheck
npm.cmd run build
npm.cmd test
npm.cmd start
```

The default browser tests expect Chrome, a production build and a free loopback port 3240. They use a disposable database under the ignored tmp directory, isolated from the real editor. They check page metadata, navigation, WCAG rules, responsive behaviour, reading preferences, job feed filtering and role-specific publishing. CI repeats the staff workflow against a disposable PostgreSQL 16 service. The test runner ignores the production connection. The only supported `RGS_TEST_DATABASE_URL` points to a disposable loopback database named `rgs_qa`.

## Publishing

On production use the Staff login link in the footer. Locally staff sign in to [/studio](http://127.0.0.1:3210/studio). No built-in account, shared password or public registration is provided. The super admin can create accounts and assign publishing permissions under **Manage users**. The CLI also supports private administration. Substitute the real work address before using these examples.

```powershell
npm.cmd run staff -- create writer@example.org marketing
npm.cmd run staff -- create recruiter@example.org hr
npm.cmd run staff -- reset writer@example.org
npm.cmd run staff -- remove recruiter@example.org
```

Use the `editor` role only for a person authorised to manage both areas. Create and reset display a generated password once. Save it privately and use an approved password manager to share it. Reset and removal invalidate existing sessions. Five successive failed attempts pause login to that account for five minutes. Sessions last eight hours.

Choose **New article** or **New vacancy**, save a draft, review it and select **Publish**. Open a published entry to update or withdraw it. Saving an existing live entry as a draft removes it from the public site. Job listings close at the end of the selected date in India. Include application instructions in the job description. The website does not collect CVs. [EmpSure options](docs/empsure.md) explain how to move job publishing to the portal.

## Local editor storage and self-hosting

To use the SQLite staff editor, run a single Node.js application with persistent local storage. It uses Node's built-in SQLite module, with a database created by the first staff account command. The default location is `.rgs-website/editor.sqlite` inside the current operating system user's home. Set `RGS_DATA_DIR` to an absolute private directory for both the application and the staff command when these run as different users. Set it in the process environment, since the standalone account command does not load Next.js environment files. Restrict access to this directory and back it up. Do not use an ephemeral serverless filesystem for this setup.

For production run the server behind HTTPS on the official domain. Use a reverse proxy with request rate limits, especially on /studio. Confirm backups and restore, restricted account access, secure cookies and hosting log retention. Review published contact details, recruitment instructions, privacy disclosures and accessibility before switching domains. The contact page opens the visitor’s own email app or copies a draft. No email is sent by the website.

## Editing and launch

- [Page and SEO field map](docs/content.md)
- [Vacancy integration contract](docs/empsure.md)
- [Accessibility review guide](docs/accessibility.md)
- [Original artwork and prompts](docs/artwork.md)

The initial content is in source control. Publishing creates additional entries in private storage. Staff articles appear on Insights, their own URLs and the sitemap. The homepage features a curated selection from source control. Keep one source tree authoritative when editing. The htdocs copy and the original workspace are separate Git checkouts. Pull the latest main branch in the other folder after pushing changes.
