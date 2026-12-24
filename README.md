# Regent Global Services website

The public site uses Next.js App Router, TypeScript, Tailwind, Framer Motion and GSAP. Fonts and artwork are local. The public pages do not load trackers or third-party font scripts. Service examples are illustrative. No client names, proposal documents, negotiated targets, testimonials or client counts are needed to run this site.

## GitHub and VM deployment

Use [psn-regent/rgs-website](https://github.com/psn-regent/rgs-website) as the shared source. Start work with `git pull --ff-only` and push verified changes to the repository. Keep the [Actions variable](https://github.com/psn-regent/rgs-website/settings/variables/actions) `VM_ONLY` set to `true` to skip Vercel publishing.

For each push to `main`, the [website workflow](https://github.com/psn-regent/rgs-website/actions/workflows/website.yml) runs the checks and packages the tested source for the VM. A manual workflow dispatch or pull request does not create that VM package. The VM polls for a successful push, verifies the package and builds the site.

Check that the installed revision in Deployment Centre and the `X-RGS-Revision` response header on the [homepage](https://website.rgsin.com/) match the push. Confirm that [/site-id.txt](https://website.rgsin.com/site-id.txt) returns exactly `Regent Global Services` and that [/contact](https://website.rgsin.com/contact) loads. The identifier checks which site answered. It stays the same across releases.

The website has no staff sign-in, publishing service or database. Public pages are pre-rendered with the current configuration. EmpSure owns staff permissions and future publishing. Keep feeds disconnected until deployment and review. The intended canonical domain remains www.rgsin.com.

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

The default browser tests expect Chrome, a production build and a free loopback port 3240. They cover search metadata, navigation, accessibility, responsive layouts, contact form validation, delivery states and read-only job feed validation. CI also checks that the retired staff area returns 404.

## Public content

Insights currently serves the built-in guides from `src/content/articles.ts`. The build generates each guide and the sitemap. The Next.js contact endpoint at `/api/contact` verifies Cloudflare Turnstile and uses Brevo’s transactional email API. A persistent directory on the VM limits the website to ten sending attempts per UTC day. Visitors can copy their message whenever sending is unavailable. See [VM setup for Turnstile and Brevo](docs/contact.md). The website does not receive job applications.

Future integrations with EmpSure must expose only approved public content. Never put a portal credential in browser code. See the [handoff](docs/empsure.md).

## Editing and launch

- [Page and SEO field map](docs/content.md)
- [Vacancy integration contract](docs/empsure.md)
- [Accessibility review guide](docs/accessibility.md)
- [Original artwork and prompts](docs/artwork.md)

The homepage features a curated selection from source control. Keep one source tree authoritative when editing. The htdocs copy and the original workspace are separate Git checkouts. Pull the latest main branch in the other folder after pushing changes.
