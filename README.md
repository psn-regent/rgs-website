# Regent Global Services website

**[Open the developer and operations handbook](docs/handbook.md)** for the complete onboarding guide, worked page example, route and service maps, EmpSure publishing, security controls, monitoring, deployment and recovery. [Chapter 17](docs/handbook.md#17-maintain-this-handbook-and-the-sharepoint-copy) explains how to regenerate the Word and PDF editions for SharePoint.

The public site uses Next.js App Router, TypeScript, Tailwind, Framer Motion and GSAP. Fonts and artwork are local. The public pages do not load trackers or third-party font scripts. Service examples are illustrative. No client names, proposal documents, negotiated targets, testimonials or client counts are needed to run this site.

## GitHub and VM deployment

Use [psn-regent/rgs-website](https://github.com/psn-regent/rgs-website) as the shared source. Start work with `git pull --ff-only` and push verified changes to the repository. The workflow has no external hosting job. Keep the repository variable `VM_ONLY=true` for compatibility with older workflow revisions.

For each push to `main`, the [website workflow](https://github.com/psn-regent/rgs-website/actions/workflows/website.yml) runs the checks and packages the tested source for the VM. A manual workflow dispatch or pull request does not create that VM package. The VM polls for a successful push, verifies the package and builds the site.

Check that the installed revision in Deployment Centre and the `X-RGS-Revision` response header on the [homepage](https://website.rgsin.com/) match the push. Confirm that [/site-id.txt](https://website.rgsin.com/site-id.txt) returns exactly `Regent Global Services` and that [/contact](https://website.rgsin.com/contact) loads. The identifier checks which site answered. It stays the same across releases.

The website has no staff sign-in, publishing service or database. EmpSure controls publication of roles and articles. Careers, the homepage, Insights and the sitemap read current data at request time. The intended canonical domain remains www.rgsin.com.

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

Insights combines the built-in guides from `src/content/articles.ts` with published EmpSure articles. Careers lists approved vacancies. See [publishing and VM setup](docs/empsure.md). The Next.js contact endpoint at `/api/contact` verifies Cloudflare Turnstile and uses Brevo’s transactional email API. A persistent directory on the VM limits the website to a maximum of 50 sending attempts per UTC day. The deployed limit is set by the VM. Visitors can copy their message whenever sending is unavailable. See [VM setup for Turnstile and Brevo](docs/contact.md). The website does not receive job applications.

Never put a portal credential in browser code.

## Editing and operations

- [Page and SEO field map](docs/content.md)
- [Contact setup and monitoring](docs/contact.md)
- [EmpSure vacancies and articles](docs/empsure.md)
- [Accessibility review guide](docs/accessibility.md)
- [Original artwork and prompts](docs/artwork.md)

The homepage takes the first three entries from the portal-first reading list, with built-in guides as fallback. Keep one source tree authoritative when editing. The htdocs copy and the original workspace are separate Git checkouts. Check local work and fetch main before switching folders.
