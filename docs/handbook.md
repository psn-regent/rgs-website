# Regent website developer handbook

**Regent Global Services**

Developer and operations guide, edition 1.0, 27 December 2026

Application baseline [8a0c876](https://github.com/psn-regent/rgs-website/tree/8a0c876f46ab69d70fb4d1fc5acdb600e914601c). The source of this handbook is [docs/handbook.md on main](https://github.com/psn-regent/rgs-website/blob/main/docs/handbook.md).

**First assignment?** Follow chapters 01 to 03, make the local change in 04 and practise the new page in 05. Use chapter 14 to test. Stop before chapter 15 if you only need a local preview. A push to main can change the public website.

**Production problem?** For an unavailable form start at 12. For suspected abuse start at 11 and 13. For a failed release start at 15 and 16. An urgent correction to a vacancy or a portal post belongs in 09.

**Verified baseline.** The VM operator confirmed the form was available at 50 website send attempts per UTC day after the upgrade. An earlier authorised enquiry reached `hello@rgsin.com`. The activation check sent no email. The baseline passed 86 automated tests. These checks describe the release at verification time. Recheck the running version before making changes.

### Find your task

- [01 Start here](#01-start-here)
- [02 Install and run a local copy](#02-install-and-run-a-local-copy)
- [03 How requests and files fit together](#03-how-requests-and-files-fit-together)
- [04 Edit the right content](#04-edit-the-right-content)
- [05 Add a page and remove it safely](#05-add-a-page-and-remove-it-safely)
- [06 Maintain all nine services](#06-maintain-all-nine-services)
- [07 Change layout, brand and interactions](#07-change-layout-brand-and-interactions)
- [08 Manage articles, metadata and redirects](#08-manage-articles-metadata-and-redirects)
- [09 Publish through EmpSure](#09-publish-through-empsure)
- [10 Trace one contact enquiry](#10-trace-one-contact-enquiry)
- [11 Understand the protection limits](#11-understand-the-protection-limits)
- [12 Operate the contact service](#12-operate-the-contact-service)
- [13 Monitor usage and respond to abuse](#13-monitor-usage-and-respond-to-abuse)
- [14 Test a change before release](#14-test-a-change-before-release)
- [15 Release through GitHub and verify the VM](#15-release-through-github-and-verify-the-vm)
- [16 Recover services and maintain the host](#16-recover-services-and-maintain-the-host)
- [17 Maintain this handbook and the SharePoint copy](#17-maintain-this-handbook-and-the-sharepoint-copy)

## 01 Start here

### Decide where the change belongs

| What you want to change | Where to start | What makes it public |
| --- | --- | --- |
| Text, service, image, page, menu or interaction | This repository in a local editor | A successful push workflow on main followed by VM installation |
| Job wording, publication or closing date | EmpSure, Hiring & onboarding | Approval and eligibility on the next website request |
| New company post or withdrawal | EmpSure, RGS Insights | Publisher action and a fresh website request |
| One of the nine original guides | `src/content/articles.ts` | Website release |
| Delivery cap, inbox or key | The protected VM settings and provider account | Recreate only the RGS service and verify it |
| Feed credentials | EmpSure API and RGS deployment settings together | Coordinated maintenance of those two services |
| DNS, TLS, proxy or a host failure | Infrastructure owner of the shared VM | Managed infrastructure change with a recovery plan |
| EmpSure product marketing site or portal UI | Separate EmpSure projects | Their own release procedures |

### Request only the access you need

- **Developer.** Get repository read access and permission to push a branch or open a pull request. Use your own GitHub account and your organisation’s sign-in method. A default checkout works without production secrets, a database, Docker or administrator access.
- **Reviewer or releaser.** Obtain access to GitHub Actions and deployment status. Confirm who can merge, approve public statements and authorise an interruption. The handbook describes capabilities. Your actual account permissions still apply.
- **Publisher.** Ask the EmpSure administrator for the required editorial or hiring role. The website has no Studio account, password reset or independent publication database.
- **Operator.** For host changes use an authorised SSH account on `rgntweb` with appropriate sudo rights. For delivery diagnosis arrange access to the relevant Turnstile widget, Brevo transactional logs and a colleague who can confirm receipt in the shared inbox. Keep credentials in the approved secret store.
- **SharePoint reader.** A copy of this guide confers no repository, portal, provider or VM permissions. Share it with the intended maintenance group. It contains internal paths and operational limits.

### Understand the names before running a command

A **repository** is the versioned project. A **checkout** is your working folder. A **branch** is an independent line of changes. A **commit** records a snapshot and has a hexadecimal identifier called a **SHA**. The remote named `origin` points to GitHub. `main` is the production branch.

A **route** is a URL path such as `/services`. A **slug** is a stable URL segment such as `managed-it`. A **component** is a reusable piece of the page. A **prop** is a value passed into it. A **build** compiles source for production. A **deployment** installs it on the server. A green build alone cannot prove what visitors see.

A **VM** is the host computer running the services. A **container** is one running service on that host. A **mount** connects it to persistent host storage. A **proxy** receives requests before the application handler. Regent uses both a shared front door called Caddy and a website-specific request check in Next.js.

### Know which address you are testing

| Address | Purpose |
| --- | --- |
| [Live Regent site](https://website.rgsin.com/) | Public deployment and the confirmed contact origin |
| `https://www.rgsin.com` | Canonical address in the source for search metadata, structured data and sitemap URLs. Check domain migration status before changing it. |
| [EmpSure portal](https://portal.rgsin.com/) | Staff tools and authenticated publication feeds |
| [EmpSure product site](https://empsure.com/) | External product information, separate from Regent’s product page |
| `http://127.0.0.1:3210` | Local development or production preview on your computer |
| `127.0.0.1:3240` and `3241` | Automated browser test server and separate feed test server |
| `127.0.0.1:8082` on the VM | Internal website check. The Host header affects the contact readiness result. |

## 02 Install and run a local copy

### Prepare a Windows workstation

1. Install Git, the Node.js 24.x runtime with npm, Google Chrome and a text editor such as Visual Studio Code. Restart your terminal after installation. Use PowerShell for the Windows examples. On macOS or Linux use `npm` in place of `npm.cmd` and equivalent shell commands for file operations.
2. Open a terminal in a private development folder. Keep the source outside web roots. An older checkout may exist in `C:\xampp\htdocs\rgs-website`. Apache does not run this app. Its `.htaccess` denies access only where Apache honours that file. Never expose the checkout through Apache.
3. Check the tools. The first command should start with `v24.`. If commands are missing, check PATH and the installation before changing project files.

```powershell
node --version
npm.cmd --version
git --version
```

### First checkout

Open [Git for Windows](https://git-scm.com/downloads/win) and [Node downloads](https://nodejs.org/en/download) if the tools are missing. Select the 24.x line for this project. Use a parent directory you control, for example a Development folder under your user profile. Open the folder in File Explorer, type `powershell` in its address bar and press Enter. Run the following once in that parent folder. Use GitHub’s sign-in prompt. Never put a credential in the clone URL.

```powershell
git clone https://github.com/psn-regent/rgs-website.git
Set-Location rgs-website
git status -sb
git remote get-url origin
git fetch origin main
git switch -c docs/first-practice origin/main
npm.cmd ci
npm.cmd run dev
```

The terminal stays busy while serving pages. Open [local home](http://127.0.0.1:3210/) and then `/services` and `/contact`. A first request can take longer while the route compiles. Save an edit to see it refresh. Use a second terminal in the project root for Git. Stop the server with Ctrl+C.

In Visual Studio Code choose File, Open Folder and select the new `rgs-website` folder containing `package.json`. Use Ctrl+P to open a file by path, Ctrl+Shift+F to search the project and Ctrl+S to save. Use Terminal, New Terminal for a prompt at the project root. On Windows, choose the PowerShell profile. Paste code in source files and commands in the matching terminal. Omit the three Markdown backticks around an example. In the PDF, use the linked GitHub source or the Word copy for long commands to preserve indentation.

The lockfile selects exact package versions. `npm.cmd ci` replaces installed dependencies from that file. It does not install system tools. If the lockfile disagrees with `package.json`, check the branch and ask the dependency change owner to reconcile the pair. Do not delete the lockfile to make a warning disappear.

### Existing checkout

```powershell
Get-Location
git status -sb
git fetch origin main
git log -1 --oneline origin/main
git diff --stat
git diff --cached --stat
```

If you see modified, staged or untracked files, identify their owner. Leave them in place. Continue in a separate clean checkout or save your own changes on a separate branch. Do not discard someone else’s work. On a clean checkout run the next commands with a fresh branch name.

```powershell
git switch main
git pull --ff-only origin main
git switch -c change/contact-introduction
npm.cmd ci
npm.cmd run dev
```

If fast-forward fails, inspect `git log --oneline --left-right main...origin/main` and reconcile local commits with the maintainer. A second checkout can be behind even on the same computer. The folder with the running server determines what appears in your browser.

### What a clean local run looks like

- The navigation, service pages and built-in guides work. No published portal roles may be listed. The original guides remain available. The normal local contact fallback lets a visitor copy a draft.
- Leave live credentials out. `.env.example` documents names only. Do not copy production settings to your laptop. The public form requires a configured HTTPS origin. A plain HTTP preview is deliberately unsuitable for real delivery.
- If 3210 is busy, stop your own old process or use `npm.cmd run dev -- -p 3211`. Open the port shown by Next. If the page looks stale, check your directory and port before clearing caches. Stop the dev server before a production build.
- If PowerShell blocks the script named `npm.ps1`, use the explicit `npm.cmd` commands. You do not need to change execution policy. On a managed network, use approved registry and certificate settings. Never disable TLS verification to fix an install.

### Local production preview

```powershell
npm.cmd run typecheck
npm.cmd run build
npm.cmd start
```

Run each command only if the previous one succeeds. Open the same loopback URL. A production preview serves the last build. Stop it, build again and start again after changes. The test runner starts its own server and does not use `npm.cmd start`.

## 03 How requests and files fit together

### Follow a page request

1. A visitor requests a page over HTTPS. The VM routes the request through the shared proxy to the Regent Next.js service. The public Node port should remain private.
2. Next resolves the path under `src/app`. `layout.tsx` provides the HTML language, local fonts, global styles, skip link, organisation data, preferences, header, main landmark and footer. A route supplies the content inside that landmark.
3. Service pages come from the known service slugs generated at build time. A server render of Careers or an Insights listing can request public data from EmpSure. The browser receives only the rendered content and data needed by client components.
4. React attaches behaviour in the browser. Files marked `"use client"` handle state, clicks, browser APIs or animation. Keep secrets, DNS, file writes and authenticated requests in server code. Values passed into a client component can reach the browser.
5. A contact submission is a separate request. Its server handler validates it, applies limits and calls Brevo. The website has server code and persistent files even though it has no application database.

### Repository map

| Path | Responsibility |
| --- | --- |
| `src/app/` | URL folders, layouts, page composition, route handlers, CSS, metadata routes and error boundaries |
| `src/components/` | Header, footer, site experience, art, motion, sections, shared controls and article template |
| `src/content/` | Checked-in text, service definitions, example projects, scenarios, article bodies and globe data |
| `src/lib/` | Contact, feeds, validation, story processing and search metadata |
| `src/proxy.ts` | First POST rate limit for the contact endpoint |
| `public/` | Public URLs such as `/regent.svg`, `/art/web.webp` and `/site-id.txt`. Anything here can be downloaded. |
| `tests/` | Playwright specifications. `fixtures/portal.cjs` supplies synthetic publication data. |
| `scripts/` | Operational and release checks. The VM package does not include this folder. |
| `.github/workflows/website.yml` | Build, browser tests and the VM source package |
| `next.config.ts` | Redirects, security headers and release identity |
| `package.json` and `package-lock.json` | Supported Node version, scripts, packages and locked dependency tree |
| `tsconfig.json` | Strict TypeScript rules and the `@/*` alias to `src/*` |
| `postcss.config.mjs` | CSS processing for Tailwind |
| `playwright.config.ts` | Test server, browser, timeouts, ports and reduced-motion default |
| `docs/` | Handbook and shorter guides. Historical previews can differ from production. |

### Read the code without guessing

`.ts` carries TypeScript logic or data. `.tsx` can contain HTML-like JSX. In JSX use `className` for CSS classes and braces for values. For example, `<h2>{home.servicesHeading}</h2>` reads a property from the object imported at the top of the file. Search the property name, then inspect every consumer.

```powershell
git grep -n -F "Nine ways we can help" -- src tests
git grep -n -F "servicesHeading" -- src
git grep -n -F "managed-it" -- src tests scripts
git ls-files src/app
```

Open folders literally named `[slug]` with the editor or PowerShell’s `Get-Content -LiteralPath 'src/app/services/[slug]/page.tsx'`. The brackets are part of the folder name. Add new services as records that use this same folder.

### Technology choices

This baseline uses Next.js 16 App Router, React 19, TypeScript, Tailwind 4, local CSS, Framer Motion, GSAP, Lucide icons and Zod validation. Use `npm.cmd ls --depth=0` to see the installed versions. Check `node_modules/next/dist/docs/` after installation for guidance matching the installed framework. Old tutorials may use a pages router, synchronous route parameters or a different proxy filename.

`.next`, `node_modules`, `test-results`, `playwright-report`, `next-env.d.ts` and build cache files are generated. Changes there disappear. Old Vercel files are not the deployment controls. Do not create a new Vercel, Neon, SMTP or BotID dependency when setting up this checkout.

## 04 Edit the right content

### Your first safe edit

In your practice branch open `src/content/site.ts`. In the `home` object change only `servicesHeading` to `"How can our team help?"`. Keep the comma that follows the value. Save. Open `/#services` and confirm the new H2 appears above all nine rows. Check the Services directory still says “Our services”. These headings are independent.

Run `git diff -- src/content/site.ts`. Expect one removed line and one added line. Undo the practice edit in the editor, save again and confirm the diff is empty. If there were earlier changes, undo only your own line. For a real edit, keep the change, search for tests that assert the old wording and follow chapters 14 and 15.

### Page-by-page editing map

Paths in this table start at `src/app/` unless they start with `src/`. Many routes get their title or description from `pages` in `src/content/site.ts`. Check the route file for visible text before editing a search description.

| Public path | Where to edit and what to verify |
| --- | --- |
| `/` | `page.tsx` sets section order. `src/content/site.ts` sets the slides, service heading and statement. Test every slide and the service anchor. |
| `/services` | `services/page.tsx` renders the finder, index, catalogue and ItemList. Check the jump links, icons and each detail link. |
| `/services/<slug>` | `services/[slug]/page.tsx` assembles content and specialist layouts. Use chapter 06 for the dependent files. |
| `/about` | `about/page.tsx` and `about/disciplines.tsx`. Check the downward link to `#perspective` and the relevant service links. |
| `/team` | `team/page.tsx`, `team/teamwork.tsx` and `team/team.module.css`. Preserve `#teams` and `#leadership`. Obtain approval for changes to the signed CEO message or portraits. |
| `/sustainability` | `sustainability/page.tsx` and `paper-estimate.tsx` in that folder. Test both ranges and reset. Treat figures from the calculator as illustrations. |
| `/products/empsure` | `products/empsure/page.tsx` and `preview.tsx`. Check the product preview and links to EmpSure, pricing and the Regent enquiry with the product selected. |
| `/careers` | `careers/page.tsx`, `growth.tsx` and `careers.module.css`. Change workplace content here. Live vacancies come from EmpSure. Check `#opportunities` and `#team-examples`. |
| `/insights` | `insights/page.tsx` selects suggested reading. `library.tsx` filters the title, description and category. The search does not read article bodies. Check result counts and Clear search. |
| `/insights/<slug>` | `insights/[slug]/page.tsx` chooses the source. `src/components/story.tsx` renders the common article. Check headings, contents, byline and related services. |
| `/contact` | `contact/page.tsx`, `topic-picker.tsx`, `draft.tsx`, `turnstile.tsx` and `contact.module.css`. Check `#topics`, `#office`, `#next-steps`, `#social` and the time controls. |
| `/privacy` and `/accessibility` | Corresponding `page.tsx` files. Update the disclosures when storage, processors or controls change. Verify links, preferences and ways to report a problem. |
| Missing or failed page | `not-found.tsx`, `error.tsx` and `global-error.tsx`. Keep recovery actions useful. Do not expose stack traces or provider errors. |
| Machine-readable routes | `robots.ts` and `sitemap.ts` produce `/robots.txt` and `/sitemap.xml`. `api/contact/route.ts` serves GET and POST. `/studio` should return 404. |

### Edit the homepage in reading order

1. **Hero.** `src/components/hero.tsx` renders `home.slides`. Each object supplies `label`, `h1` as an array of lines, `description`, `action`, `href` and `image`. The current keys select a globe, an admissions book and a web illustration. Preserve short lines and test all slides on a short laptop screen. The initial call to action targets `#services`.
2. **Client journey and service finder.** `src/content/scenarios.ts` supplies `journey` and `situations`. `src/components/explorers.tsx` renders the interactive options. Edit the situation, the suggested check and the recommended slugs together. The finder also appears in Services. The `teams` data supports careers examples.
3. **Service rows.** `src/components/service-row.tsx` receives each service’s name, summary, image and slug in array order. Opening a row should lead to the same service as the corresponding menu item.
4. **Scroll statement.** `home.serviceStatement` supplies `heading`, `body` and `emphasis`. Read them together as two sentences. See chapter 07 if the reveal or line breaks change.
5. **Working across time zones.** Change the `steps` in `src/components/chapters.tsx`. Each entry has an icon, a heading, explanatory copy and a worked example. `Highlights` is shared with other pages. Edit local data for a change intended only for Home.
6. **Insights and questions.** The final cards are the first three results of `readingList()`. While waiting, the homepage can show the first three built-in guides. Edit the `Questions` props in `src/app/page.tsx` for the homepage FAQ. The closing `Enquire` is shared.

### Update a contact detail everywhere it matters

Edit `site.email`, `site.phone`, `site.office` or `socialProfiles` in `src/content/site.ts`. Search for the previous literal with `git grep -n -F` across `src`, `scripts` and `tests`. Check header actions, footer shortcuts, map search, telephone link, contact email, privacy page, careers link and organisation data in the page source.

Changing the visible email does not override a configured `CONTACT_TO` on the VM. Coordinate an inbox change with the operator, update the production smoke test if it checks the previous address and verify receipt with the new mailbox owner. The sender and the reply address have different jobs. See chapter 10.

For a social network, check the `name`, `handle` and HTTPS `href` together. Inspect `src/components/social-links.tsx` and its CSS module for icon mapping and labels. The profile list also supplies `sameAs` in organisation data. Open links signed out and confirm they lead to the organisation.

### Change a starter or contact topic

`src/content/enquiries.ts` defines `topics`, `starters` and `messageLimit`. Service names come from `menuServices`. Each starter uses a stable `id`, `title`, `hint` and `text`. Bracketed prompts are extracted from all templates. A matching placeholder still present in the message stops submission. Use brackets only for text a visitor must replace.

The starter IDs are `project`, `problem`, `quote` and `call`. When adding one, update `starterIcons` in `src/components/ui.tsx` and search for the existing IDs. Check selection, replacement, removal, focus, character count and the direct link `/contact?starter=quote`. A new topic must match the server’s allowed values. Never accept a recipient address from a URL or form field.

## 05 Add a page and remove it safely

This exercise adds a local page called Project preparation. It demonstrates metadata, a breadcrumb, a full section, navigation, an accessible link and a browser test. Use a training branch and leave the exercise out of a production release.

### Step 1. Add the page record

In `src/content/site.ts` find `export const pages = {`. Insert this property immediately inside the object. Its key has no leading slash.

```ts
  "project-preparation": {
    title: "Project preparation",
    h1: "Prepare for a project call.",
    description:
      "Use a short example to explain what needs to change and who will review the outcome.",
    introduction:
      "Bring a fictional example and leave customer records out.",
  },
```

The sitemap and public route tests use the keys of `pages`. Creating the record without the route creates a broken URL. The description needs to be meaningful and longer than 40 characters for the existing public test.

### Step 2. Create the route

Create the folder `src/app/project-preparation`. Save this complete file as `page.tsx` inside it. The root layout already provides `main`, the header and footer.

```tsx
import Link from "next/link";
import { PageHead } from "@/components/ui";
import { pages } from "@/content/site";
import { meta } from "@/lib/seo";

const path = "/project-preparation";
const page = pages["project-preparation"];
export const metadata = meta(path, page, "workshop");

export default function Preparation() {
  return (
    <>
      <PageHead
        path={path}
        label="Project preparation"
        {...page}
        image="workshop"
        action={["Review the checklist", "#checklist"]}
      />
      <section className="tint" id="checklist"
        aria-labelledby="check-title">
        <div className="wrap section split">
          <div>
            <p className="kicker">Before the call</p>
            <h2 id="check-title">What needs to change?</h2>
            <p>Show us where a request currently gets stuck.</p>
          </div>
          <div>
            <h3>Bring one example</h3>
            <p>Who receives it? Who makes the decision?</p>
            <p>Agree what a successful handover looks like.</p>
            <Link className="text-link"
              href="/contact?starter=project">
              Plan a project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
```

The `meta` helper sets the canonical URL, title, description and social card. `PageHead` supplies the H1 and breadcrumb. The image key refers to an existing WebP. The fragment after `#` is the destination element’s unique ID. Keep a single H1 and give each section a meaningful H2. Before a real launch replace practice copy with approved detail that justifies a new page.

### Step 3. Make it reachable

In `src/components/header.tsx` append this member to the `company` array immediately after Sustainability. The existing `Compass` import is sufficient for the exercise.

```tsx
  { href: "/project-preparation",
    label: "Project preparation", icon: Compass },
```

In `src/components/ui.tsx` find the footer navigation labelled Company. Add this pair inside its list of paths and labels.

```tsx
  ["/project-preparation", "Project preparation"],
```

In `tests/navigation.spec.ts` find the test named “About us has one toggle for its label and chevron”. Add `"Project preparation",` just after `"Sustainability",` in its `#company-list a` expected text array. Keep all three original labels. The test checks the whole menu in order on both desktop and mobile.

In a browser open About us and choose Project preparation. Follow Review the checklist and then Plan a project. Check the contact draft, browser Back and the footer link on desktop and mobile. Inspect the page at 320 pixels wide. A fourth menu entry can change a panel’s spacing even if the link works.

### Step 4. Add an automated check

Save this as `tests/preparation.spec.ts`. The role locators look for the accessible names visitors encounter.

```ts
import { test, expect } from "@playwright/test";

test("Project preparation opens a project draft", async ({ page }) => {
  await page.goto("/project-preparation");
  await expect(page.getByRole("heading", { level: 1 }))
    .toHaveText("Prepare for a project call.");
  await page.getByRole("link", {
    name: "Review the checklist"
  }).click();
  await expect(page).toHaveURL(/#checklist$/);
  await page.locator("#checklist").getByRole("link", {
    name: "Plan a project"
  }).click();
  await expect(page.getByLabel("How can we help?"))
    .toHaveValue(/\[project\]/);
});
```

```powershell
npm.cmd run typecheck
npm.cmd run build
npm.cmd test -- tests/preparation.spec.ts tests/navigation.spec.ts
npm.cmd test -- tests/public.spec.ts
git status -sb
```

Check the generated sitemap, navigation and full test suite before any real release. If a navigation test asserts the complete old list, add an assertion for the new link and preserve the existing checks.

### Step 5. Retire a page

1. Find every reference with `git grep -n -F "project-preparation" -- src tests scripts next.config.ts`. Also search the editor for untracked files, CMS links and inbound campaign URLs. Git grep normally searches tracked files.
2. For this private exercise undo the menu test addition, both links and the `pages` entry, then delete only the new exercise folder and its test. Confirm the changed file list with `git status -sb`. An exercise never published needs no redirect.
3. For a real page, identify a genuinely equivalent destination and add the path mapping in `next.config.ts` before removal. Check for redirect loops and chains. If there is no equivalent, remove all internal links and return the site’s actual 404. Preserve tests for that decision.
4. Remove only assets with no remaining references, including image keys available to EmpSure. Rebuild, visit the old address, inspect the destination, check the sitemap and confirm navigation on a phone. Retain the previous commit for recovery.

## 06 Maintain all nine services

### Map a service to its files

Use `/services/` followed by the slug in the first column. The second column is both the layout and the artwork key today. They are separate properties. The final column names the built-in guide referenced by the pilot.

| Slug | Layout | Interactive content and related guide |
| --- | --- | --- |
| `student-management-systems` | `platforms` | System map, SITS:Vision and student information systems. `programme-transfer` |
| `digital-learning` | `learning` | Teaching term timeline and Moodle expertise. `first-week-access` |
| `admissions-support` | `admissions` | Application, checks, interviews, assessments and decisions. `admissions-queues` |
| `data-management` | `records` | Data quality timeline. `clean-records` |
| `managed-it` | `it` | Incident demonstration and capability matrix. `service-interruption` |
| `customer-support` | `campus-support` | Call desk and specialist handovers. `service-interruption` |
| `web-development` | `web` | Device preview, development, build stages and technology. `campaign-handover` |
| `digital-marketing` | `marketing` | Creative work and campaigns. `campaign-handover` |
| `business-process-outsourcing` | `bpo` | Queue example and case stages. `clean-records` |

The historical layout key `campus-support` still drives customer support. The public path uses `customer-support`. Only student systems, digital learning and admissions are education-specific. Keep the other descriptions useful across sectors.

### Change one service without changing the wrong surface

Find the object by `slug` in `src/content/services.ts`. Check the `Service` type at the top. Keep commas between fields and square brackets around pairs. Escaping a quote inside a quoted string prevents the compiler from treating it as the end of the value.

| Field | Reader and implications |
| --- | --- |
| `slug` | URL, catalogue anchor, menu group, pilot key, related links and optional EmpSure association |
| `name` | Row, directory, navigation, footer and contact topic. Renaming it can affect bookmarked enquiry links. |
| `summary` | Short homepage description. Keep it brief enough for the service row. |
| `overview` and `highlights` | Catalogue paragraph and optional list. Without highlights, the catalogue uses the first three scope titles. Some layouts reuse overview. |
| `title` and `description` | Search and social metadata. Also check service structured data. |
| `h1` and `intro` | Detail opening. The headline can differ from the menu label. |
| `example` and `nextCheck` | Two-part worked example and follow-up. Preserve the example’s question and response structure. |
| `scope` | Ordered pairs of capability heading and explanation. Several presentations match this array by index. |
| `handover` and `faq` | First conversation and question/answer pairs. Each question must have a distinct label. |
| `related` | Another actual slug. Check the bottom link. The page assumes a match exists. |
| `image` and `layout` | Artwork filename stem and presentation selector. Changing layout can also change client work, sample, controls and delivery content. |

For example, to add a question about a pilot, append a pair inside the intended `faq` array. Check the closing comma of the previous pair.

```ts
    [
      "Can we start with a sample?",
      "Bring an anonymised example so we can agree what to check.",
    ],
```

Open that FAQ, open another and confirm the first closes. Recheck both columns with the longest answer open. Do not add the same answer to the shared `Questions` component unless it genuinely applies everywhere.

### Follow the detail page from top to bottom

Start at `src/app/services/[slug]/page.tsx`. All filenames in this list are in that directory unless a different path is given.

1. `generateStaticParams` maps known service slugs. `dynamicParams = false` limits valid routes. `get` awaits the route parameters, looks up the service and can return a missing page. `generateMetadata` uses the same lookup.
2. `chapters.tsx` contains the `headings` map, `Opening`, `Example` and `Capabilities`. `demos.tsx` contains example interfaces. Choose the module by the heading or button you see. The page’s `scopeFirst` array puts capabilities first on platforms, admissions, IT and customer support.
3. `platforms.tsx` adds expertise and jump links for SITS:Vision and Moodle. `chapter-track.tsx` and `platform-section.tsx` support the timeline presentation. `showcase.tsx` contains `SystemMap`, `CasePath` and `BuildStages`. Match every step label, icon and example to the corresponding `scope` entry.
4. `studio.tsx` and `technology.tsx` are web development content. This studio refers to development work. It does not provide staff sign-in. Check the desktop and mobile preview in `demos.tsx` when changing example text or sizing.
5. `client-work.tsx` maps layouts to approved UK College of Business and Computing (UKCBC) examples. `records` and `bpo` deliberately map to `null`. The web example uses `public/art/ukcbc-homepage.jpg`. Obtain approval before changing client attribution, screenshots or outcomes.
6. `src/content/delivery.ts` is keyed by layout and rendered by `delivery.tsx` and `review.tsx`. Each record has three checks, one sample of kind `record`, `timeline` or `checklist`, three sample rows and two review views. Counts must make sense against the same total. They illustrate a review, never a measured client result.
7. `src/content/pilots.ts` is keyed by slug. Edit `title`, `trial`, `review`, `challenge`, `priorities` and `guide` together. The guide must resolve in `src/content/articles.ts`. Finish with questions, related navigation and the service enquiry action.

### How Build your brief works

`src/components/brief.tsx` puts the service name and repeated zero-based `item` values in a link. Index 0 means the first priority. Open `/contact?service=Admissions+support&item=0&item=2`. The first and third priorities should appear in the editable draft in list order. No message is sent by following this link.

`Enquiry` in `draft.tsx` resolves the name against `menuServices` and reads the allowed priority text from the matching pilot. Arbitrary message text from the URL is not imported. The older name “Website design & development” maps to `web-development`. `product=EmpSure` takes priority over a service. `topic=careers` supplies the Careers fallback. Valid selected priorities take precedence over a starter.

Append rather than reorder priorities when old links must retain their meaning. For a redesign, introduce stable option identifiers with compatibility for old numeric values. Keep addresses, private examples and contact details out of query strings.

### Add a tenth service

1. Agree the public name, sector, permanent slug, actual capability, sample, related service and approved illustration. Search for the slug across source, tests, redirects and portal references first.
2. Add a complete object to `services`. Use an existing object as a structural example. If reusing a layout, examine every branch tied to it first. A reused layout also inherits its UKCBC treatment and delivery example. Use a distinct layout or split those decisions by slug where attribution differs.
3. For a distinct layout, extend the `Service["layout"]` union. Supply `headings`, the opening, example handling, capabilities and any demo. Add a delivery record and an explicit client story selection, using `null` where there is no approved work. Check CSS selectors for `service-<layout>`.
4. Add a matching pilot with existing guide and related slug. Check places that assume complete lookups. The `!` in `articles.find(...)!` only silences a type warning. A missing guide can still break the build.
5. Add `[LucideIcon, "short caption"]` under the slug in `src/components/service-menu.ts`. Insert the slug once in the correct `groups` array in `header.tsx`. The footer looks up icons independently. `menuServices` and contact topics are derived from the main list.
6. Add the public image and motion treatment. Update relevant examples, finder choices, service links and any fixed row counts. Search `git grep -in -E "nine|all 9|toHaveCount[(]9[)]" -- src tests scripts`. Review each hit individually. Nine original guides are a different count.
7. Run the complete checks. Visit Home, Services, the detail route, contact brief, related articles, header, footer, mobile menu and sitemap. Test every stage in sequence, backwards, on touch and by keyboard. Check any new image key agreed with EmpSure.

### Rename, hide or retire a service

Removing a menu link only changes discoverability. A generated route is still public. Before removing it, reassign incoming `related` links, guide associations, finder suggestions, team links, pilot references, menu entries and portal articles. A stale EmpSure service or image key can invalidate an entire feed. Coordinate that change first.

For a URL change, keep an explicit old-to-new redirect and preserve the old contact name if bookmarks matter. For a permanent withdrawal remove the record, dependent entries and unused artwork only after checking consumers. Test the previous URL, the sitemap and portal publication with a fresh build. Document the effective date and replacement.

## 07 Change layout, brand and interactions

### Find the style that wins

Use the browser’s Inspect tool on the element. In Computed find the property, expand it and follow the winning stylesheet. Temporarily disable the declaration and check desktop and narrow widths. Save the smallest change in the owning file. A change in developer tools alone vanishes on reload.

The root `src/app/layout.tsx` loads DM Sans Variable and Instrument Serif italic locally. `src/app/globals.css` imports Tailwind and the project stylesheets. It defines `--ink` (#091f3d), `--text` (#263f58), `--blue` (#134a83), `--teal` (#006d6c), `--night` (#04172c), `--mint` (#83eee2), `--accent` (#50c2bb) and spacing variables. A token change can affect every route. Inspect both themes and high contrast.

| Change | Files and checks |
| --- | --- |
| Site frame, typography and hero | `globals.css`, `inside.css`, `features.css`. Check headings, overflow, controls and the first screen. |
| Company and page sections | `company.css`, `organisation.css` and nearby `*.module.css`. Modules are imported as objects, for example `styles.letter`. |
| Service layouts and demos | `services.css`, `showcase.css` and the modules in `services/[slug]`. Inspect all layouts before changing shared selectors. |
| Header, buttons and footer | `navigation.css`, `gleam.css`, `footer.css`, `header.tsx`, `ui.tsx` and `footer-controls.tsx` |
| Motion and content controls | `interactions.css`, `icon-motion.css`, `currents.css`, `guidance.css` and the component-specific modules |
| Long-form reading | `src/components/story.tsx` and `story.module.css`. Compare built-in and portal articles. |

### Add and remove a section

Use the checklist section from chapter 05 as a pattern. Place the outer `section` next to another page-level section. Use a unique ID, a labelled H2, a `wrap section` content container and small subheadings where needed. Use `tint` for a pale band or `night` on a full-width dark band. Check the colour of every text link against its actual background.

`--section-height` is `100dvh` for screen layouts. A minimum height lets longer content expand. `--section-shift` moves half the compact header height into the upper gap. Opening sections compensate for the expanded header. The nine rows, timelines, catalogue and longer reading areas have their own spacing. Keep the time-to-talk strip and footer outside full-screen rules.

Measure the gap from the bottom of the visible sticky header to the first content and from the last content to the bottom of the viewport. Check after scrolling both ways. If text runs a little beyond the screen, inspect margins, line lengths and button wrapping before reducing spacing. Do not crop content, force an exact height or add an internal scroll box to conceal overflow.

To remove a section, search for its ID with and without `#`. Remove jump links, navigation references, unused imports, event handlers and exclusive styles. Check links from other routes and saved contact starters. Never remove the target of a skip link or an `aria-labelledby` relationship alone.

### Navigation and footer

- `header.tsx` contains top-level `links`, company dropdown items, service `groups` and active-path logic. About us opens one dropdown. Discover RGS leads to `/about`. Check mouse, keyboard, Escape, outside click and mobile controls. Do not nest a link inside a toggle.
- The header samples `main .hero`, `main .night`, `main .enquire` and `footer`. Keep a small dark card on a local class. Incorrectly marking it `night` can turn the whole header dark while the page behind is light.
- `Footer` in `ui.tsx` owns company links, service directory, contact shortcuts and legal links. Service rows flash the divider. View all services uses the text underline and arrow. Test the two separately. `TimeBridge` owns time controls. Check a date when the UK clock differs from winter time.
- `AccordionItem` renders native `details` with `name="page-accordion"`. The shared name gives page-wide exclusivity. `Questions` opens its first item initially. Keep one `summary` and the `accordion-body` wrapper. Test rapid switching and zoom with a long answer.

### Images and motion

Copy approved web-ready assets to `public/art` with lower-case names. A key such as `workshop` resolves to `/art/workshop.webp`. Do not add the extension twice. Check case on Linux. A `story-` key selects a photo treatment in `Art`. Give informative images a useful text alternative. Mark redundant decoration appropriately. Avoid publishing raw originals with private metadata.

The full Regent marks include `public/regent.svg` and `public/regent-white.svg`. Also inspect `public/regent-mark-white.svg`, raster fallbacks, `src/app/icon.svg`, `apple-icon.png` and the inline artwork in `arrival.tsx`. Replacing one SVG does not update all of these. Check a cold reload, an internal navigation, the favicon, dark and light menus and the organisation logo in structured data.

| Effect | How to work on it |
| --- | --- |
| Loading mark | `arrival.tsx` and `arrival.module.css` use inline paths and a 1750 ms base duration. The root layout handles first-paint timing. Keep an exit path that does not wait on network calls. |
| Globe | `globe.tsx`, `globe.module.css` and `src/content/land.json`. Check drag, release, easing, reset, keyboard and the two Kerala routes. Confirm a globe gesture does not switch hero slides. |
| Scroll statement | `service-statement.tsx` measures the panel and sets `--progress`. `service-statement.module.css` sets the track height and word reveal. Pin only when it fits. Check the full text with preferences and forced colours. |
| Service art | `animated-art.tsx` uses a canvas over the original image and looks for a link or `data-art-trigger`. `service-motion.ts` selects the gesture by image key. Artwork changes can invalidate the coordinates used to draw it. |
| Interface icons | `icon-motion.ts` maps Lucide names to element-specific paths. Inspect the SVG’s child order after an icon or dependency change. Preserve direction, touch behaviour, focus and the reduced-motion fallback. |
| Waves and pointer | `currents.tsx`, `line-art.tsx`, `footer-controls.tsx` and `experience.tsx`. Keep decoration out of the tab order. The reading panel’s progress is driven by scrolling. Avoid adding automatic travelling points elsewhere. |

### Scrolling and preferences

`section-snap.ts` measures page-level boundaries on input. Screen-size sections can advance on one gesture. Long sections scroll normally until near an edge. Slight overflows get a chance to show the last lines. The pinned statement waits for its full range. A reverse gesture should land at the appropriate end of the previous section. Before changing thresholds test trackpad momentum, mouse wheel, touch, keyboard, anchors and browser history.

`experience.tsx` listens for the system motion preference and stores choices under `rgs-still`, `rgs-large`, `rgs-spacious` and `rgs-contrast` with `on` or `off`. The layout applies choices before hydration. Use `usePreferences()` in client controls. Clean up observers, listeners and animations on unmount. Keep essential content accessible with motion off. Check `tests/adaptive.spec.ts` and `tests/viewport.spec.ts` if a section lands differently after an edit.

## 08 Manage articles, metadata and redirects

### Pick the right publishing route

Use EmpSure for routine articles that writers need to edit or withdraw independently. Keep the original permanent guides in Git. `src/lib/publications.ts` asks for a fresh snapshot, reuses it within a request and puts the portal results in feed order before the local articles. Ordering by date is the publisher’s responsibility. There is no second sort in the website.

`src/app/insights/[slug]/page.tsx` checks the built-in guides first. A matching local slug wins. A malformed or missing slug reaches `notFound()`. If the remote feed fails, a portal-only article can also appear missing. Verify the feed before deciding that a publisher withdrew it.

### Add a built-in guide

1. Confirm the slug is unused in both systems. The current reserved slugs are `campaign-handover`, `clean-records`, `service-interruption`, `first-week-access`, `admissions-queues`, `programme-transfer`, `course-page`, `campus-incident` and `open-day-follow-up`.
2. Add a record inside the `articles` array in `src/content/articles.ts`. The example uses escaped newlines to separate paragraphs. A body can also use the existing multiline style.
3. If a pilot should feature it, change that pilot’s `guide`. A local guide’s related services come from the reverse lookup of those pilot values. A portal article uses the service supplied in its publication record.
4. Rebuild and check the list, search by category, detail page, reading time, contents links and sitemap. Test with no feeds. To retire a guide, give every referring pilot a replacement and review redirects before freeing the slug.

```ts
  {
    slug: "handover-checklist",
    title: "Who owns the next step?",
    category: "Operations",
    description: "Check a handover before another team takes over.",
    image: "story-paperwork",
    body: "Choose a fictional request.\n\n## Check ownership\n\n" +
      "Ask the next person what they would do and by when.",
  },
```

`guideDocument` in `src/lib/story.ts` separates paragraphs on blank lines. Only a paragraph starting with `## ` becomes an H2. It is a small text format. Pasting an arbitrary Markdown table, HTML embed or rich-text document will not reproduce an editor layout. Reading time uses the word count divided by 220, rounded up, with a one-minute minimum.

### Understand search and social previews

- `meta` in `src/lib/seo.tsx` joins `site.origin` with a leading-slash path. The root title template adds the company name. Avoid adding the suffix yourself. The homepage has an absolute title. Choose a unique title and a description that accurately previews the page.
- Open page source and find `rel="canonical"`, `og:title`, `og:image` and `application/ld+json`. There should be one canonical entry. Open the absolute image URL signed out. A working relative image on the development server does not establish that the canonical host serves it.
- `Schema` escapes less-than characters before inserting JSON. Keep schema values consistent with visible content. Organisation, breadcrumbs, service list, individual service and article schemas have different purposes. Never pass untrusted HTML to the page.
- `src/app/sitemap.ts` combines the root, `pages` keys, service slugs and current reading list. The baseline has 29 entries before portal articles. `robots.ts` allows crawling and points to the sitemap. A missing sitemap entry does not restrict public access. Careers has one listing page, without a dedicated URL for each job.

### Preserve old links

Permanent redirects live in `next.config.ts`. Add a quoted source and destination to the mapping in `redirects()`. Choose a direct destination that exists. Restart the server or rebuild. Inspect the first response without automatic redirect following.

```powershell
curl.exe -sS -D - -o NUL http://127.0.0.1:3210/services/bpo
```

Expect a 308 with the intended Location. Open the destination and verify a 200. Existing pairs include `/blog` and `/blogs/our-insights` to `/insights`, `/products` to `/products/empsure`, `/discover/about-us` to `/about`, `/contact/contact-us` to `/contact`, `/careers/jobs` to `/careers` and `/services/our-services` to `/services`. Under `/services/`, the old slugs `student-records`, `campus-support` and `bpo` point to `data-management`, `customer-support` and `business-process-outsourcing` respectively.

## 09 Publish through EmpSure

### Publish and close a vacancy

1. Sign in to EmpSure with the authorised hiring role. Open Hiring & onboarding, then Openings. Select the actual role. Check that it is Open and has an unfilled place.
2. Enter a clear public title, location, description and application instructions. Put instructions inside the public description. The website displays plain text with line breaks and an email enquiry link. It has no CV upload or application database.
3. Set the approved closing date, enable Publish on RGS website and save. Use a signed-out browser to open [Careers openings](https://website.rgsin.com/careers#opportunities). Refresh an already open tab. Expand the role and check its wording and last day.
4. To withdraw it, disable publication or pause or close it in EmpSure. Recheck in a new request. An expired role or one with no remaining places also drops out. Reconfirm publication approval before reopening. Closing dates are inclusive in Asia/Kolkata.

### Publish, change and withdraw a post

1. An EmpSure Super Admin assigns the writer or publisher role in RGS Insights under Manage access. A writer prepares drafts. A publisher controls the public version.
2. Enter a unique lower-case slug, title, category, description and approved cover. Use an approved public byline or leave it blank for the organisation. Select only a current service. Choose a stable slug before publication.
3. Start with an introduction, add a level-two heading and put text below every heading. Use level three only inside a section. Preview heading order, spelling, mobile layout and links. Do not include internal records, personal applications or private screenshots.
4. Save the draft. Editing a draft of a live article leaves the existing published snapshot available until a publisher releases the new version. Publish the approved version. Open `/insights` in a new request, search the title and check `/insights/<slug>`, sharing metadata, related service, homepage position and sitemap.
5. Withdraw through EmpSure. Check a fresh listing, direct article URL and sitemap. A withdrawn portal-only detail should be missing. If one page seems stale, force a fresh request before investigating caching. Do not add a local copy to fix a temporary outage.

### Server-side contract

`src/lib/empsure.ts` uses only the fixed origin `https://portal.rgsin.com`. Each server call uses a distinct Bearer credential, `Accept: application/json`, no redirects, `no-store` and a four-second timeout. HTTP 200, JSON content type and valid UTF-8 are required. The 12 MiB limit applies to declared and streamed bytes. An unexpected extra property can invalidate an entire snapshot because schemas are strict.

| Feed | EmpSure API variable | Website variable |
| --- | --- | --- |
| `/api/public/rgs-vacancies` | `RGS_JOBS_FEED_TOKEN` | `EMPSURE_FEED_TOKEN` |
| `/api/public/rgs-insights` | `RGS_INSIGHTS_FEED_TOKEN` | `EMPSURE_INSIGHTS_FEED_TOKEN` |

Tokens must differ, contain at least 32 characters and have no whitespace. The optional legacy `EMPSURE_PUBLIC_JOBS_URL` must match the full fixed vacancies endpoint exactly if provided. An absent token usually means disabled and returns an empty array. A configured jobs URL without a jobs token returns `null`. Equal tokens, bad configuration, a failed request or invalid response can also return `null`.

### Jobs schema

`src/lib/vacancies.ts` expects a `jobs` array of at most 200 records with unique positive integer IDs. Required keys and limits are shown in this synthetic example.

```json
{
  "jobs": [{
    "id": 42,
    "title": "Example support role",
    "location": "Example office",
    "description": "Example public instructions only.",
    "closing": null,
    "status": "Open",
    "published": true,
    "places": 2,
    "filled": 1
  }]
}
```

Title and location are non-empty up to 180 characters each. Description is non-empty up to 16,000. Closing is an ISO date such as `2027-03-15` or null. Status is Open, Paused or Closed. Places is a positive integer and filled a non-negative integer. RGS independently requires publication, Open, places greater than filled and no expired date. Only ID, title, location, description and closing survive projection.

### Article schema

`src/lib/insights.ts` expects an `articles` array with unique slugs. Slugs use lower-case letters and digits separated by single hyphens, maximum 85 characters. Built-in slugs are reserved. Required fields include the following, even where the allowed value can be an empty string.

| Field | Validation and effect |
| --- | --- |
| `title` and `category` | Non-empty, each at most 120 characters |
| `description` | Non-empty, at most 200 characters |
| `image` | Up to 80 characters. Current service image key or `story-` followed by mobile, network, paperwork, atrium, lecture or open-day |
| `author` and `service` | Up to 80 and 100 characters. Empty byline uses the provider. A non-empty service must be a known slug. |
| `seoTitle` and `seoDescription` | Up to 120 and 200. Empty strings fall back to the public title and description. |
| `publishedAt` | ISO date-time accepted by `z.iso.datetime()`. Use UTC, for example `2026-12-01T09:00:00Z`. |
| `doc` | Structured document conforming to `documentSchema` and `layoutIssue` in `src/lib/story.ts` |

The document contains 1 to 500 blocks. Supported blocks are paragraphs, H2/H3 headings, blockquotes with paragraphs and ordered or bullet lists whose items each contain one paragraph. Inline text may carry up to three supported marks for bold, italic and links. A hard break is supported. Links must be site-relative with a single leading slash or HTTPS without credentials. The link validator rejects whitespace, backslashes, control characters and URLs above 2,048 characters.

Use `tests/fixtures/portal.cjs` as the executable sample for a contract change. Update EmpSure and website validation in a compatible sequence. First release a reader that accepts the intended format, then change the producer and verify both states before removing legacy support.

### Investigate a missing publication

1. Compare a fresh portal publication with a new public request. A draft, empty approved list, filled vacancy or elapsed date needs no deployment.
2. Careers distinguishes “no vacancies” from “can’t load”. Insights falls back to built-in guides. That fallback can conceal a broken feed. Check a known published slug and the sitemap.
3. On a configured authorised server `npm.cmd run jobs:check` from a checkout prints a count using the existing process environment. The production package excludes scripts. Use the container check below on the VM instead. Do not paste credentials into a shell command.
4. HTTP 401 suggests a missing or mismatched credential. A timeout suggests routing, DNS or availability. A 200 with a count proves transport only. Check the response contract and the public route for final eligibility. Never copy a raw payload to a ticket.

```bash
sudo docker exec -i rgntweb-rgs-1 node - <<'NODE'
(async () => {
  const e = process.env;
  for (const [path, name, key] of [
    ["vacancies", "jobs", e.EMPSURE_FEED_TOKEN],
    ["insights", "articles", e.EMPSURE_INSIGHTS_FEED_TOKEN]
  ]) {
    if (!key) { console.log(name, "unset"); continue; }
    try {
      const url = "https://portal.rgsin.com/api/public/rgs-" + path;
      const r = await fetch(url, {
        headers: {Authorization: "Bearer " + key},
        redirect: "error", signal: AbortSignal.timeout(4000)
      });
      const rows = r.ok ? (await r.json())[name] : null;
      console.log(name, r.status,
        Array.isArray(rows) ? rows.length : "check feed");
    } catch { console.log(name, "connection or response error"); }
  }
})();
NODE
```

The original host activation authenticated both feeds with zero public entries at that time. This does not describe today’s content. `scripts/activate-feeds.py` is a one-time installer for a particular shared stack. Do not rerun it as a health check, remove existing credentials to force it through or recreate the whole stack. See chapter 16 for rotation.

## 10 Trace one contact enquiry

### What the visitor sees

The contact page offers topic selection, a name, an email address, an editable message and optional templates. `src/app/contact/draft.tsx` loads `GET /api/contact` with a ten-second timeout. A ready response has `available: true` and a public `siteKey`. A paused, misconfigured or full form reports `available: false`. There is no secret key, inbox configuration or remaining allowance in that response.

The browser loads the Cloudflare SDK only for an enabled form. `turnstile.tsx` uses the `contact` action and interaction-only appearance. At widths below 300 pixels it requests the compact widget. The script load has a 15-second timeout. A failed, timed-out or expired challenge offers retry and draft recovery. The form asks for a fresh token after each send attempt.

The browser allows up to 45 seconds for the contact POST. A successful response clears the form. Otherwise visitors can correct fields or keep the message, with Copy message and direct email available for delivery or verification problems. A draft lives in page state. Copy it before leaving or refreshing. A timeout can mean the provider received the message without the browser receiving confirmation.

### What the server accepts

The handler lives in `src/app/api/contact/route.ts` and uses the Node runtime. This example describes the JSON shape for a mocked local test. The sample token cannot authorise a real request. Do not send it to production.

```json
{
  "name": "Example Visitor",
  "email": "visitor@example.org",
  "topic": "General enquiry",
  "message": "Can we discuss a website project next week?",
  "website": "",
  "turnstileToken": "mock-test-value"
}
```

| Gate in execution order | What happens |
| --- | --- |
| Proxy | `src/proxy.ts` applies to POST on `/api/contact`. It can reject a burst before the handler parses JSON or calls another service. |
| Origin and shape | Compare the browser Origin and Host to the configured HTTPS site. Require JSON. Check declared size and stop the streamed body above 16,384 bytes. |
| Input validation | `contact-mail.ts` uses a strict Zod object. Unknown fields fail. Trimmed name requires a letter, 1 to 100 characters and no control characters. Email must pass syntax checks, 254 total and 64 before @. |
| Message and decoy | Topic must be on the allowed list. Trimmed message is 10 to 2,000 characters with no NUL or unreplaced starter prompt. The hidden `website` field must be an empty string. |
| Readiness and challenge | Missing settings stop sending. A real challenge token is required for delivery and capped at 2,048 characters. `turnstile.ts` verifies success, exact hostname and action with a six-second timeout. |
| Verified limits and scoring | Apply the rolling limits and combined signals described in chapter 11. A high-risk message stops before DNS and Brevo. |
| Domain lookup | `acceptsMail` checks MX mail records using the domain only. No MX record permits an IPv4 or IPv6 address fallback. An explicit null MX refuses mail. A temporary lookup error is retryable. |
| Sender history and daily slot | Reserve against repeat sends and the shared UTC budget. A storage fault must not send an unaccounted message. |
| Brevo | Send one plain-text transactional request to the configured recipient with a ten-second timeout and no automatic retry. Count the outcome without logging the enquiry. |

### Delivery and proof

The server calls `https://api.brevo.com/v3/smtp/email` over HTTPS using the website API key. The path contains `smtp` but this is a transactional API call. No Exchange login, SMTP password, direct mail relay or database worker is required.

| Message property | Source |
| --- | --- |
| From | RGS website, `contact-form@rgsin.com` at this baseline |
| To | `hello@rgsin.com` from `CONTACT_TO` or the site default |
| Reply-To | Visitor’s validated address. Replies go there, so review it before sending sensitive information. |
| Subject | `[RGS website]` followed by the allowed topic |
| Body | Plain-text name, email, topic and message. No uploaded attachments. |
| Brevo tag | `rgs-contact` distinguishes website messages from other account usage. |

RGS recognises a 201 and a non-empty `messageId` as provider acceptance. The handler then returns `{ "sent": true }`. Check [Brevo’s transactional API](https://developers.brevo.com/reference/send-transac-email) when changing the response contract. A browser success, a provider log entry and a message seen in the destination inbox are three different pieces of evidence.

### Verify delivery with one authorised enquiry

1. Confirm the form is available, the sender is verified in Brevo, the intended mailbox owner is expecting a test and there is capacity. Choose a reference made from the UTC date and time.
2. Open the actual HTTPS contact page in a normal browser. Choose General enquiry and enter a work address you control. Use a short message such as “Approved website delivery check RGS-YYYYMMDD-HHMM UTC. Please confirm receipt.” Replace the time. Include no employee or customer records.
3. Let the widget complete and press Send once. Record the time, UI result and reference. If the browser times out, first check logs and the inbox. A repeat may be blocked or may send another copy.
4. In Brevo open transactional logs, filter the appropriate period and `rgs-contact` tag and inspect the matching outcome. Count distinct messages. Several events can refer to the same email.
5. Ask the mailbox owner to check Inbox and quarantine and inspect Reply-To without sending a reply. Record only the status and reference in the change ticket. This uses a real send attempt. An API readiness check or sandbox acceptance cannot replace it.

## 11 Understand the protection limits

### What is actually enforced

**The hard spending control is 50 website send attempts per UTC calendar day.** The operator confirmed the VM activation with existing usage preserved. The shared account was described as 300 per day. If that allowance is unchanged and the accounting windows align, 50 of 300 is one sixth. Other users can still spend credits. The form does not reserve 250 for EmpSure or read the Brevo balance.

The limits below describe the checked-in implementation and the confirmed single-VM setup. They do not establish an observed spam-block percentage. Multiple controls limit abuse at different stages, consistent with [OWASP guidance on automated traffic](https://cheatsheetseries.owasp.org/cheatsheets/Bot_Management_and_Anti-Automation_Cheat_Sheet.html).

| Control | Threshold | Scope and lifetime |
| --- | --- | --- |
| Early IP limit | 20 POSTs per rolling 60 seconds | One Next.js proxy process. The 21st can return 429 before external calls. |
| Early total | 120 POSTs per rolling 60 seconds | All accepted entries in that proxy process. GET stays outside this limit. |
| Verified IP | 5 per rolling 10 minutes | One handler process after Turnstile. The next request can receive 429 even if earlier messages failed a later check. |
| Verified total | 60 per rolling 10 minutes | All IPs in that handler process. This is separate from the daily budget. |
| Per email | 3 reserved delivery attempts per rolling hour | Shared directory for website workers. Different IPs using the same address share this limit. |
| Repeated message | 30 minutes | Same normalised address and message. A different visitor may use the same template. |
| Concurrent send | One active send per sender | An empty directory acts as a lock. A later attempt can recover a stale lock after 60 seconds. |
| Daily ceiling | 50 reservations | Persistent shared directory, UTC midnight reset. No automated refund for failures or timeouts. |

The VM check found no Caddy rate-limit module. The early layer is implemented in [Next.js Proxy](https://nextjs.org/docs/app/api-reference/file-conventions/proxy). The shared edge must overwrite `X-Real-IP` with the trusted client address. `contact-burst.ts` ignores browser forwarding chains and groups missing or invalid addresses into one unknown bucket. If many offices are unexpectedly blocked, verify this boundary before increasing limits. Do not expose the application port externally.

Both in-memory windows reset on process restart and are independent across processes. Requests refused by a full window do not append to it. Additional replicas can increase aggregate burst capacity. Shared-IP visitors can still affect each other. Multiple machines need a genuinely shared atomic counter or a redesigned central budget before scaling. Never give each replica an independent allowance of 50.

### How the combined score works

See `src/lib/contact-spam.ts`. Text is normalised with NFKC Unicode normalisation, lower casing, removal of two zero-width characters, whitespace collapse and trimming. The score is a rule for deciding whether to block. It has no statistical interpretation.

| Signal | Points |
| --- | --- |
| Verified challenge timestamp between now and less than 1.5 seconds ago | 1. Missing, invalid or future timestamps do not earn this point. |
| Email domain or its subdomain on the small local temporary-address list | 1. No address is sent to a reputation provider. |
| A sequence of four words appears at least three times with URLs removed | 2 |
| Two or three recognised web links | 1 |
| Four or more recognised web links | 2 instead of the lower link score |
| Promotional pattern groups, such as backlink sales, guaranteed rankings, giveaways, pressure tactics or selling followers | 2 per matching group, up to 4 |

The handler blocks at **five or more points and either promotional wording or repetition**. Link detection recognises HTTP, HTTPS and www forms. The time signal uses the verified challenge timestamp. It does not measure the time spent typing. There is no mandatory waiting period.

- **Portfolio.** Four links, a fast challenge and a temporary mailbox total four. Without repetition or sales wording the enquiry continues through the remaining checks.
- **Sales spam.** Two distinct promotional groups and two links total five. The form returns a review message and does not spend a Brevo attempt.
- **Possible false positive.** A genuine security or marketing enquiry that quotes several pitches and includes links could cross the threshold. The visitor can edit or email directly. Reproduce with synthetic text and add a test before adjusting the rule.

Cloudflare validation is performed on the server. [Cloudflare’s validation guide](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) describes the token lifetime and validation response. RGS renews the widget after an attempt and separately enforces duplicate protection. A valid challenge cannot establish a visitor’s identity, intent or mailbox ownership. DNS establishes only whether the domain appears capable of receiving mail. The form has no email confirmation step.

### What survives a restart

`contact-history.ts` uses keyed HMAC-SHA-256 fingerprints derived from the server-side Turnstile secret. The sender is trimmed and lowercased. The body fingerprint includes the sender and normalised text. Changing topic, case or whitespace alone does not create a new enquiry. A different address has a different fingerprint. Rotation changes those fingerprints, so recent comparisons may no longer match. It does not reset existing daily slots.

| Pattern under the private quota directory | Meaning and handling |
| --- | --- |
| `rgs-contact-YYYY-MM-DD-N` | Empty slot N created exclusively before the network call. The first available slot wins. Slots 1 through 50 include the old 1 through 10. |
| `rgs-lock-<fingerprint>` | Temporary per-sender directory. Normally removed in the completion path. Do not clear it by hand while sends are running. |
| `rgs-recent-<time>-<sender>-<body>` | Empty recent marker. Expired entries are removed on a later send check. A definite provider refusal can change the body suffix to `failed` so a retry remains possible. |
| `rgs-events-YYYY-MM-DD` | Daily counts and fixed labels only. See chapter 13. A report appears only after activity. |

A timeout can hide a provider acceptance. The recent marker remains to prevent a duplicate. A definite refusal still consumes an hourly attempt and a daily reservation. An I/O failure after reservation can also consume a slot. Treat the quota file count as a conservative ceiling on calls. Never delete markers to free capacity.

Daily slots older than seven days are pruned on a later day’s first reservation. Daily reports older than seven days are pruned on later activity. Old files can therefore remain on a quiet system. Keyed fingerprints are short-lived pseudonymous data. Protect the directory and backups even though they contain no plaintext enquiry body.

### Where protection ends

- The site checks the browser origin, request shape, decoy field, challenge, DNS, score and limits. A determined sender with a valid address and ordinary language can still pass. Direct mail to the published address bypasses website controls.
- The checks protect the website’s use of its key. They cannot cap independent calls made with a leaked API key, inbox spam, other Brevo integrations or an upstream denial of service. The in-memory limits are not an edge firewall.
- The website does not write submissions into a local CRM. Brevo, the recipient’s mail system and infrastructure logs have separate access and retention settings. Confirm their actual policies with the relevant administrators before making retention claims.
- `next.config.ts` sets `nosniff`, frame denial, a strict-origin cross-origin referrer policy, disabled camera, microphone and geolocation, and a limited content security policy covering base URI, ancestors, objects and form targets. It disables the Next powered-by header. The policy does not define a full script allowlist. Inspect actual response headers after infrastructure changes.
- A software test pass is neither a penetration test nor an accessibility certification. Treat new third-party scripts, credentials, file uploads, form recipients and changes to the trust boundary as changes requiring design and privacy review.

## 12 Operate the contact service

### Confirm the environment first

The following Bash commands are for an authorised operator on the Ubuntu VM through SSH or PuTTY. Run at the host prompt, outside Docker. `sudo docker exec` starts only the specified command in the named container. Do not work from the EmpSure application shell. If a check fails, stop and investigate before making changes.

```bash
hostname
sudo docker ps --filter name=rgntweb-rgs-1 \
  --format 'table {{.Names}}\t{{.Status}}\t{{.Image}}'
sudo readlink -f /opt/rgntweb/current
sudo stat -c '%U:%G %a %n' /etc/rgs-website \
  /etc/rgs-website/contact.env
sudo docker exec -i rgntweb-rgs-1 node - <<'NODE'
const e = process.env, fs = require('node:fs');
const dir = '/var/lib/rgs-website/contact';
console.log('Daily cap', e.CONTACT_DAILY_LIMIT);
console.log('Origin', e.CONTACT_ORIGIN === 'https://website.rgsin.com');
console.log('Sender', e.BREVO_SENDER_EMAIL === 'contact-form@rgsin.com');
console.log('Recipient', e.CONTACT_TO === 'hello@rgsin.com');
for (const k of ['TURNSTILE_SITE_KEY','TURNSTILE_SECRET_KEY',
                 'BREVO_API_KEY']) console.log(k, !!e[k]?.trim());
console.log('Mount', e.CONTACT_QUOTA_DIR === dir &&
  fs.readFileSync('/proc/self/mountinfo','utf8').includes(' '+dir+' '));
fs.accessSync(dir, 7);
console.log('Quota directory accessible');
NODE
curl -fsS -H 'Host: website.rgsin.com' \
  http://127.0.0.1:8082/api/contact | jq '{available}'
curl -fsS https://website.rgsin.com/api/contact | jq '{available}'
```

Expect `rgntweb`, the healthy RGS image, a current release under `/opt/rgntweb/releases/`, root-owned private directory 700, file 600, daily cap 50 and true checks on this configuration. During normal operation with free capacity both readiness requests should return true. An internal request without the public Host header can correctly return false. The public result does not reveal the cap.

### Private settings inventory

The host keeps one setting per line in `/etc/rgs-website/contact.env`. The Compose overlay reads raw values. Use exact names and plain values with no surrounding quotes, trailing commentary or extra spaces. Keep the file outside checkout and web roots. Never source it in a shell. The example file in Git omits secrets and is not a production file.

| Setting | Purpose and expected value |
| --- | --- |
| `CONTACT_ORIGIN` | HTTPS origin `https://website.rgsin.com` with no path, credentials, query or fragment |
| `TURNSTILE_SITE_KEY` | Public site key from the widget for this deployment |
| `TURNSTILE_SECRET_KEY` | Private secret for that same widget. Different from the site key. Public dummy values are refused. |
| `BREVO_API_KEY` | Dedicated active transactional API credential. Never a portal token or an SMTP password. |
| `BREVO_SENDER_EMAIL` | Verified sender `contact-form@rgsin.com` |
| `CONTACT_TO` | Destination `hello@rgsin.com`. Check who monitors it before changing. |
| `CONTACT_DAILY_LIMIT` | `50` currently. Whole numbers 1 to 50 enable the permitted budget. `0` pauses delivery. Missing or out-of-range settings leave fallback only. |
| `CONTACT_QUOTA_DIR` | `/var/lib/rgs-website/contact`, the same persistent directory inside and outside the RGS container |

The host’s `portal/deploy/vm/manage.sh` validates the non-secret limit. In public mode it exports `RGS_CONTACT_LIMIT` to `rgs-contact.yml`, which overrides the container’s `CONTACT_DAILY_LIMIT`. In private mode it exports zero. The original script accepted at most 10. Manually editing the environment alone on an old host can silently pause the form.

### What was installed and what to preserve

The operator confirmed the one-time migration from 10 to 50. `scripts/raise-contact-limit.py` validated the installed website revision and running image, checked the pinned host script and overlay, saved private recovery copies under `/opt/rgntweb/shared/before-rgs-50-*`, updated the limit validator and setting, recreated RGS and checked readiness. The reported result was “RGS form available. Daily cap 50. Existing usage preserved. No email sent.”

Do not replay this migration for routine upgrades. It is tied to a particular layout and release. The website workflow cannot update host control files. When replacing the VM deployment kit, check that the public range still includes 50, that private mode forces zero and that both feed mappings and the quota mount survive.

The original upgraded `manage.sh` and `rgs-contact.yml` SHA-256 values, in that order, are below. A later intentional edit may change them. A mismatch calls for review against the deployed scripts. Never force a match by overwriting a newer host file.

```text
5916c9f4daba777aea4b4c8f3ee2863cd9c615dfd6ba9b4dea33ac43c2eae30a
09826f3de99756cbce12de3998540415f5b70fcdc8e1387d110fa08b3b628e98
```

```bash
sudo sha256sum /opt/rgntweb/current/portal/deploy/vm/manage.sh \
  /opt/rgntweb/current/portal/deploy/vm/rgs-contact.yml
```

### Pause, lower or restore the cap

1. Check the hostname, running release and current limit with the read-only commands. Avoid an active deployment. Use an authorised maintenance window. Recreating the RGS container can briefly interrupt the site and a form in progress.
2. Back up the settings privately and open the protected file. The temporary folder contains a complete secret file. Keep it on the host and restrict retention to the approved recovery policy.

```bash
backup=$(sudo mktemp -d /opt/rgntweb/shared/before-contact.XXXXXXXX)
sudo test -d "$backup" && sudo install -m 600 -o root -g root \
  /etc/rgs-website/contact.env "$backup/contact.env"
sudo test -s "$backup/contact.env" && echo "Backup ready"
```

3. Proceed only after Backup ready. Use `sudoedit /etc/rgs-website/contact.env`. Find the single line beginning `CONTACT_DAILY_LIMIT=`. Use `0` for copy-only, `10` for a lower ceiling or `50` for normal service. Change just the number. In nano, save with Ctrl+O, Enter and Ctrl+X. If a different editor opens, use its save and exit command. Do not append a second setting.
4. Apply the managed action below. Do not restart the entire Compose stack. A simple restart of the old container may retain its old environment.

```bash
sudo bash /opt/rgntweb/current/portal/deploy/vm/manage.sh rgs-configure
```

5. Repeat the checks above. For a pause expect zero and `available: false`. For restoration expect the chosen number and true if usage is below that number. Check the public form. A lower cap below the number already used pauses sends until capacity is available. Re-enabling does not clear history.
6. If the change fails, check the active release and private mode first. Restore only the previous value with `sudoedit` and repeat the managed action. If other changes or rotations intervened, compare with the protected backup locally and involve the operator. Avoid restoring unrelated keys or exposing a diff. Never remove the quota folder.

### Replace a provider credential

1. **Cloudflare.** Select the existing Turnstile widget before deciding to create one. For a replacement, use the [dashboard widget guide](https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/), add the intended hostname without scheme or path, choose Managed and leave pre-clearance off for this integration. Use the matching site key and secret from that widget. Confirm the page can load scripts and frames from `https://challenges.cloudflare.com` if a gateway policy is added.
2. **Brevo.** Under Settings, Senders, Domains, IPs, check the sender’s verification. In SMTP & API open the API keys area. Create a separate restricted key named for the RGS website. Review [Brevo’s permission matrix](https://help.brevo.com/hc/en-us/articles/40158277171474-About-API-key-permissions). Select All within Transactional email to enable sending and leave unrelated resources at None. That scope also permits other transactional operations. Keep the key private and check any outbound IP restrictions.
3. **Separation.** Treat these as provisioning instructions. The readiness endpoint cannot prove the current dashboard permissions. Never revoke a credential shared with EmpSure without coordinating its replacement. Keep a record of key purpose, responsible team and rotation date in the private inventory. Store the value only in the secret store and required server configuration.

Use the same private backup and edit procedure. Update the affected fields, run `rgs-configure` and check presence and readiness. Open the public form and, with approval, confirm one real delivery. Then retire superseded credentials where the provider supports overlap. If a credential was exposed, prioritise revocation, pause delivery, rotate affected values and investigate provider usage before resuming. Never restore a compromised secret.

### Diagnose by response

Use the browser Network panel to identify the request method, HTTP status and returned error name. Do not share the request body, network archive or screenshots of key values.

| Result | Meaning and next check |
| --- | --- |
| GET 200, false | Wrong host, paused, missing or invalid settings, full budget or inaccessible directory. Check the VM results and slot count. |
| GET true, no send control available | SDK may still be loading or blocked. Check network policy, widget hostname, content security policy, browser extensions and Retry spam check. |
| POST 400 | Validate the first field, topic, decoy and starter placeholders. Check client and server versions. |
| 403 | Check exact HTTPS Origin, Host, token, widget action and hostname. Obtain a fresh challenge. Never turn off verification to diagnose it. |
| 409 | Matching recent message or send in progress. Check the original attempt before resubmitting. |
| 413 or 415 | Declared body too large or wrong content type. The handler expects JSON. A streamed oversize body may surface as invalid input. |
| 422 | `domain` indicates a mail-routing issue. `review` indicates the combined score. Let visitors amend the draft or use email. |
| 429 | `burst` recommends one minute. `limit` recommends ten minutes. `email_limit` uses a rolling hour. Inspect counters before adjusting controls. |
| 502 | Delivery unconfirmed. Check provider status, sender, restrictions, allowance and transactional logs before retry. |
| 503 | Read the response code. `verification`, `dns` and `unavailable` have different causes. Check dependencies, configuration, capacity and storage. |
| Sent but absent | Match reference in Brevo, check delivery, bounce or block events, then mailbox rules and quarantine. Confirm the recipient configured inside the container. |

## 13 Monitor usage and respond to abuse

### Read counts without opening any message

Run this in PuTTY on the host. It covers today and the six preceding UTC dates. It reads only reservation names and the event counters, never keys, form submissions or the portal database. Each output line starts with the day and number of slots used. Busy dates list their recorded categories. No report may simply mean no activity or a date before deployment.

```bash
sudo python3 - <<'REPORT'
from collections import Counter
from datetime import datetime, timedelta, timezone
from pathlib import Path
import re
base = Path('/var/lib/rgs-website/contact')
today = datetime.now(timezone.utc).date()
for offset in range(6, -1, -1):
    day = (today - timedelta(days=offset)).isoformat()
    slots = sum(1 for p in base.glob('rgs-contact-' + day + '-*')
                if p.name.split('-')[-1].isdigit())
    totals = Counter()
    events = base / ('rgs-events-' + day)
    print(day, 'attempts', slots)
    if not events.is_file() or events.is_symlink():
        print('  no event report')
        continue
    with events.open(encoding='ascii', errors='replace') as handle:
        for line in handle:
            m = re.fullmatch(r'(\d{1,15}) ([a-z_]+)', line.strip())
            if m:
                totals[m[2]] += int(m[1])
    for name, count in sorted(totals.items()):
        print(' ', name, count)
REPORT
```

### Interpret the numbers

| Category | Interpretation |
| --- | --- |
| `sent` | Brevo returned an accepted receipt. Compare with actual inbox evidence. |
| `delivery` | Provider refusal or unconfirmed result. A slot may already have been used. |
| `origin`, `format`, `size` | Request failed an early protocol or size check. |
| `honeypot`, `invalid` | Hidden field filled or input rejected. Review possible autofill and validation issues. |
| `proxy_ip`, `proxy_total` | First limit by address or total. Batched over five seconds, so a restart can lose a pending count. |
| `verification` | Missing or rejected token, or a verification service error. These are not all bots. |
| `ip_limit`, `total_limit`, `email_limit` | A verified window or sender quota was reached. |
| `fast_signal`, `disposable_signal` | Observations that may accompany any later result. Never add them to rejections. |
| `spam` | Combined score blocked the enquiry. This is a classification and may include genuine enquiries. |
| `domain`, `dns` | Domain cannot receive mail or lookup temporarily failed. |
| `duplicate`, `in_progress` | Duplicate suppression or sender currently busy. Can be an ordinary double click. |
| `unavailable` | Missing settings, storage issue, exhausted quota or reservation failure. |

### Review the first week and future changes

Capture the UTC day, slot count, accepted requests, unconfirmed delivery, score rejections, rate limits, verification errors, confirmed unwanted inbox messages and reports from genuine visitors. Use aggregate numbers. Do not store email addresses or message examples in the handbook. Compare with distinct `rgs-contact` messages in Brevo. The website can record several signals for one request and cannot see all provider activity.

For example, 14 attempts, 13 acceptances and one timeout can consume 14 slots. Eight spam rejections earlier in the process did not cause those 14 calls. If two of the 13 messages that actually reached the inbox were judged unwanted, the observed unwanted share there is 2/13, about 15%. That does not measure what fraction of all bots were stopped.

### Respond proportionately

- **High rejection count with low slot use.** Confirm legitimate enquiries are still possible. Identify the top reason and compare with recent releases. No need to increase friction just because bots tried.
- **Large spike in verification failures after a change.** Check hostname, key pairing, script loading and provider status. Test in a normal browser on a second network before treating this as abuse.
- **Many slots used with unwanted inbox traffic.** Lower the cap or pause using chapter 12. Check whether spend is actually tagged for the site. Review anonymised patterns and add a synthetic regression case before changing the score. A leaked credential requires provider action.
- **False positives.** Offer the direct inbox, note the stage and approximate time, reproduce with invented data, change one rule and rerun the genuine and spam cases. Track the outcome. Avoid permanent exemptions based on an unverified email address.
- **No report or inconsistent totals.** Check mount, time, write permissions, process restart and date boundary. Diagnostics are best-effort. A failed statistics write must not turn an accepted send into a retry.

## 14 Test a change before release

### Choose the checks

Run from the repository root in PowerShell. A focused test shortens the feedback loop. Always rebuild after changing application code. The runner serves the compiled production build, so stale output can make a test appear to pass against yesterday’s work.

```powershell
npm.cmd run typecheck
npm.cmd run build
npm.cmd test -- tests/contact.spec.ts tests/contact-protection.spec.ts
npm.cmd test
```

`typecheck` first generates Next route types and then runs the TypeScript compiler without emitting JavaScript. `build` catches broken static routes and missing content. `test` runs Playwright. The two contact suites use simulated verification and delivery. Keep live settings out of the test environment. Do not point automated burst tests at the public site.

| Test under `tests/` | When to run it |
| --- | --- |
| `public.spec.ts` | Route list, sitemap, titles, descriptions, canonical URLs, links, axe, reflow, legacy URLs and feed behaviour |
| `navigation.spec.ts` | Menu targets, opening position, Back, About toggle, desktop and mobile, retired staff routes |
| `organisation.spec.ts` | Company, product, BPO, missing-page recovery and team links |
| `adaptive.spec.ts` | Wheel gestures, header theme, slides, long sections and timelines |
| `viewport.spec.ts` | Header-adjusted centring, partial overflow and web client example |
| `interactions.spec.ts` | Scroll reveal, preview, service illustrations, controls, pointer effects and accordions |
| `experience.spec.ts` | Logo arrival, team, expertise and client work, service journeys |
| `states.spec.ts` | Accessible menu and modal states, footer, motion preferences, globe and clocks |
| `explorers.spec.ts` | Finder, journey, mobile brief, templates, teams and guide search |
| `service-coverage.spec.ts` | App development, branding, individual icon animations and touch |
| `careers-contact.spec.ts` | Growth examples, topic selection, form focus and social links |
| `feeds.spec.ts` | Publication schema, new requests, withdrawal and failure using simulated portal data |
| `contact.spec.ts` | Draft, challenge, origin, delivery, DNS and concurrent budget reservations |
| `contact-protection.spec.ts` | Genuine visitors, scoring, burst and duplicate limits, concurrent requests, budget resets and anonymous counts |

### Diagnose a failing run

The project config uses one worker, a 120-second test timeout, ten-second action timeout, an initial 1366 by 800 viewport and reduced motion by default. Individual specs can override these. Local runs use Chrome. CI installs Chromium. Leave ports 3240 and 3241 free. The runner refuses to reuse an existing server.

```powershell
npm.cmd test -- tests/navigation.spec.ts --headed
npm.cmd test -- tests/contact-protection.spec.ts -g "Fast autofill"
Get-NetTCPConnection -State Listen -LocalPort 3210,3240,3241
```

- **Address already in use.** Get the owning process ID and look it up with `Get-Process -Id 1234` using the real number. Stop only your own previous preview or test in its terminal. Never terminate every Node process on the machine.
- **Type generation or module error.** Check the exact filename case, alias, Node version, working directory and lockfile. Reinstall with `npm.cmd ci` in a clean checkout if dependencies are inconsistent. Resolve the first reported error first.
- **A locator cannot find a control.** Inspect its role and accessible name in the browser. Check whether a menu must be opened or the test still expects old copy. Preserve the behaviour assertion when updating text. Do not add timeouts to hide a broken interaction.
- **Works locally but fails on Linux.** Compare filename case, tracked assets, CI browser, environment, production build and generated routes. Check `git status -sb` for an untracked dependency. Use `git mv` via an intermediate filename for case-only renames on Windows.
- **Unexpected diff.** `npm.cmd run format` rewrites all of `src` and `tests`. Prefer a scoped check such as `npx.cmd prettier --check src/content/site.ts`. Review changes before staging.
- **Browser artefacts.** Inspect `test-results` for available failure context. Keep reports, traces, local settings and screenshots out of Git. A trace from a live browser can include private data.

### Human acceptance checklist

1. Open a fresh desktop session and a phone-sized session. Check at 320, 390, 1366 and 1920 CSS pixels wide. Include a short laptop height, landscape orientation and 200% and 400% zoom. Verify messages, images and long headings can expand.
2. Use Tab, Shift+Tab, Enter, Space and Escape. Try the skip link, dropdowns, reading dialog, brief, topic picker, accordions, search, globe and footer. Check visible focus and return to the trigger when a dialog closes.
3. Change each reading preference, reload, combine options and reset. Try operating-system reduced motion before load and forced colours. Test with a screen reader, such as NVDA on Windows and VoiceOver on iOS. Check names, headings, live errors and announcement order.
4. With normal motion enabled, scroll up and down through long and short sections. Open an answer near a boundary. Check the last line remains readable. Verify the page starts at its hero after navigation and direct hash links land on their targets.
5. Compare text and controls against both themes, gradients, hover, focus and selected states. Test real content, long titles and empty and unavailable states. Check a draft stays editable after a rejected submission.
6. Record route, build SHA, browser, viewport, input method, expected and actual result, severity, fix and retest. The target is [WCAG 2.2 AAA](https://www.w3.org/TR/WCAG22/). The available automated rules cover a subset. [W3C evaluation guidance](https://www.w3.org/WAI/test-evaluate/) describes the need for human assessment. Do not publish an unverified compliance claim.

## 15 Release through GitHub and verify the VM

### Prepare a reviewable commit

Before your first commit, run `git branch --show-current` and confirm a feature branch. Check `git config --get user.name` and `git config --get user.email` privately. If missing, set the repository-local values with `git config --local user.name "Your approved name"` and `git config --local user.email "your-approved-commit-address"`, replacing the examples. Both values appear in Git history. Use an approved GitHub no-reply address if appropriate. Authentication to push is a separate sign-in.

The example below assumes a single intentional change in `site.ts`. Replace that path with the actual reviewed files. Never stage private source documents, credentials, screenshots of inboxes or portal records. A file under `public` will be publicly retrievable. Use the original source artwork only if its publication is approved.

```powershell
git status -sb
git fetch origin main
git diff --stat
git diff --check
git diff -- src/content/site.ts
git add -- src/content/site.ts
git diff --cached --check
git diff --cached --stat
git diff --cached
git commit -m "Clarify the service directory introduction"
git push -u origin HEAD
```

Check you are on the intended feature branch before the push. For a path containing brackets use `git --literal-pathspecs add -- 'src/app/services/[slug]/page.tsx'`. If the wrong file was just staged, `git restore --staged -- path/to/file` removes it from staging while preserving local edits. Review the staged diff again.

Open a pull request to `main` in [the Regent repository](https://github.com/psn-regent/rgs-website). Include scope, before and after behaviour, tests, accessibility checks, affected settings and rollback plan. Follow repository permissions and review practice. If main advances, integrate the updated main with the branch, resolve conflicts file by file, rerun checks and push normally. Never force-push main.

On GitHub open Pull requests, then New pull request. Select main as the base and your pushed branch as compare. Inspect Files changed and the destination repository before selecting Create pull request. Review the checks and request review from the appropriate maintainer. Merge only when the change is approved for publication. A training branch can remain local. Closing an unmerged request leaves production untouched.

### What happens after merge

1. The [website workflow](https://github.com/psn-regent/rgs-website/actions/workflows/website.yml) runs on pull requests, manual dispatches and pushes to main. Open Actions, choose the run for the resulting main SHA and inspect each job. The resulting merge SHA may differ from the feature commit. See [GitHub’s workflow history guide](https://docs.github.com/en/actions/how-tos/monitor-workflows/view-workflow-run-history).
2. The check job uses Ubuntu, Node 24, `npm ci`, type checking, a production build, Chromium installation and the test suite. A failed check prevents packaging. Save the failing spec and step. Review logs for secrets before sharing excerpts.
3. Only a successful push to main in `psn-regent/rgs-website` can run the VM package job. A new manual dispatch or pull request alone does not publish a package. The source artefact is named `rgntweb-<sha>-<attempt>` and retained for seven days.
4. The package contains `package.json`, `package-lock.json`, `next.config.ts`, `postcss.config.mjs`, `tsconfig.json`, `public` and `src`. Docs, tests, scripts and host settings are outside it. A new runtime file at the repository root can work locally yet be absent from the VM. Check the workflow allowlist before relying on it.
5. The VM polling service validates the package, builds and installs the RGS image. GitHub success precedes installation. Check Deployment Centre for the RGS revision. Older workflows used different hosting. Retain `VM_ONLY=true` for compatibility with those revisions. The current workflow has no Vercel deploy step.

### Confirm the exact revision

From the updated local checkout, fetch the release SHA. If another change has landed since the intended release, compare with the specific SHA in the Actions run instead of assuming the current branch head.

```powershell
git fetch origin main
$sha = (git rev-parse origin/main).Trim()
$base = 'https://website.rgsin.com'
$r = Invoke-WebRequest -UseBasicParsing -Uri "$base/site-id.txt"
$r.Content.Trim()
$r.Headers['X-RGS-Revision']
$sha
Invoke-RestMethod "$base/api/contact" | Select-Object available
```

The identifier must be `Regent Global Services`. The revision header must equal the full intended SHA. If either differs, check deployment status before declaring success. The content of `site-id.txt` deliberately stays the same across versions.

Run the existing read-only public smoke check once the version matches.

```powershell
node scripts/check-production.mjs $base $sha
```

This checks selected routes, the release header, expected text, sitemap and retirement of Studio. It does not submit the form. If approved copy changes a hard-coded smoke expectation, update that test in the same release. Check the actual changed page on desktop and mobile, then Careers, Insights and contact readiness. Record the workflow URL, installed SHA, check time and any manual sign-off.

### Roll back a change in source

For a normal single-parent commit, start a clean branch from current main. Replace the quoted placeholder with the actual unwanted SHA after inspecting its diff. Do not use the following example on a merge commit without identifying the correct mainline parent and reviewing the impact.

```powershell
git fetch origin main
git switch -c repair/revert-change origin/main
$bad = 'REPLACE_WITH_REVIEWED_COMMIT_SHA'
git show --stat $bad
git revert --no-commit $bad
git diff --cached
npm.cmd run typecheck
npm.cmd run build
npm.cmd test
```

If everything is correct, commit the reversal, push the repair branch and use the same review, merge and verification path. On a conflict, resolve and review or use `git revert --abort` if a revert is in progress. Do not reset shared history. For a merge or a change spanning several dependent releases, prepare a focused correction with the maintainer.

**Compatibility warning.** Before installing an application version that refuses limits above 10, lower the VM limit to 10 or pause it using chapter 12. Confirm the desired setting again after recovery. A code revert cannot undo a portal publication, an already sent email, a secret rotation or a DNS change.

## 16 Recover services and maintain the host

### Know the boundary

The website repository contains application source. The shared VM also relies on separately managed deployment controls, gateway routing and secret storage. A Git clone alone cannot rebuild this infrastructure. Record access to the maintained infrastructure project, host backups and the organisation’s recovery procedure before undertaking a replacement. Do not copy a production environment file into this guide.

| Host location or service | Function |
| --- | --- |
| `/opt/rgntweb/current` | Active release link. Resolve it each time. Never hard-code an old release directory. |
| `/opt/rgntweb/shared/installed.json` | Installed application revisions and tags. Check the RGS entry only. |
| `/opt/rgntweb/shared/vm.env` | Private shared environment, including separate feed credentials. Contains settings beyond the website. |
| `portal/deploy/vm/` under current | Host `manage.sh`, base stack and mode-specific overlays |
| `public.yml` and `rgs-contact.yml` | Website feed mappings and opt-in mail configuration respectively |
| `/opt/rgntweb/shared/edge-ip` | Marker used by the manager for public mode. Do not change it to troubleshoot a form. |
| `/opt/rgntweb/shared/rgs-contact.configured` | Managed contact attachment marker. Preserve in host recovery. |
| `rgntweb-rgs-1` | Regent website container. Managed Compose service name is `rgs`. |
| `rgntweb-proxy-1` and `rgntweb-api-1` | Shared gateway and EmpSure API. Restarting either can affect other users. |

### If the site still shows the old release

1. Verify the correct repository, main SHA, Actions trigger and both jobs. A manual run can be green without a usable VM package. Compare the artefact age with the seven-day retention period.
2. Check the public header and site identifier. If a different site answers, review hostname and routing with infrastructure. A matching site identifier with an older SHA usually needs deployment investigation.
3. In Deployment Centre compare the RGS installed revision to the push. On the host use the read-only commands below. Do not dump the environment, unrestricted container inspection, raw logs or Compose configuration to a shared terminal.
4. If health or a release is in transition, let the operator inspect the deployment service and its protected diagnostics. Never clear lock files, change the current symlink manually, overwrite installed state or rebuild the entire shared stack as a shortcut.

```bash
sudo jq '.rgs | {sha,tag}' /opt/rgntweb/shared/installed.json
sudo docker inspect -f '{{.Config.Image}}' rgntweb-rgs-1
sudo docker inspect -f '{{.State.Health.Status}}' rgntweb-rgs-1
sudo docker compose ls -a
df -h /opt/rgntweb /var/lib/rgs-website/contact
date -u
```

### Replace a feed key or investigate a 401

Identify the one affected feed using chapter 09. Confirm the portal and website variable names. The deployment uses one secret per feed mapped to both consumers. Plan an authorised window with the portal owner because API recreation can interrupt portal transactions. Preserve the other credential, contact overlay, backup configuration and unrelated services.

1. Make controlled private recovery copies. Confirm no active rollout. Use an approved secret generator to create 32 random bytes encoded as hexadecimal. Keep it inside the protected administrative environment.
2. Update only the corresponding source variable in the root-only shared configuration. Verify the correct target mapping in `public.yml` and the API environment. Do not paste the secret into a command line, chat, Git, browser code or a screenshot.
3. Use the current shared deployment procedure to recreate the API and RGS services with their installed images. The RGS-only contact command cannot update the API. If either service is unhealthy, stop and involve the platform owner.
4. Verify both authenticated counts, public pages and an approved publication. A zero count can be correct. On failure, restore the affected mapping or rotate again in coordination with the owner. Never restore an obsolete full `vm.env` over newer portal configuration.

### Change the public domain

1. Confirm the final address, DNS owner, TLS certificate coverage, host routing and rollback target. Verify the future host serves the correct identifier and known SHA before redirecting visitors.
2. Compare `site.origin` with the intended canonical host. Update search metadata, sitemap references, organisation data, public checks and approved external links. Review existing redirects for chains.
3. Arrange widget coverage for the intended host. Update `CONTACT_ORIGIN` and review any literal host in host validation, including the pinned `verify_contact` function. This baseline verifies `website.rgsin.com`. An environment-only change can fail its check. The portal endpoint is separate.
4. Coordinate routing and configuration so the canonical contact page and its POST share the same origin. Redirect legacy page traffic to the chosen host. Do not depend on redirecting a submitted form payload across origins.
5. Check public HTTPS, old and new paths, canonical URLs, social previews, a fresh challenge, authorised test delivery, feed reads, privacy information and both mobile and desktop links. Roll back routing and matched settings together if required.

### Recover after a host failure

Start with the infrastructure owner’s known-good backups, pinned controls and image or source for the last verified release. Confirm the release identity, managed service definitions, TLS routing and protected settings. Restore the existing quota directory with the correct ownership and all daily slots before enabling delivery. The observed RGS container used UID and GID 1000. Verify the actual runtime identity before changing permissions.

If the day’s usage cannot be reconstructed confidently, keep delivery paused, retain the copy fallback and reconcile with the provider and operator. Starting a fresh empty volume can unintentionally grant a second daily budget. Never run a competing live sender during a restore. Test both feeds and the public form status, then restore the chosen cap and arrange one authorised delivery check.

The website has no local employee database, accounts or article editor to restore. EmpSure data recovery belongs to its own team. Hand over an incident record with start and end time in UTC, affected routes, last good and recovered revisions, service status, user impact, corrective action and remaining risks.

## 17 Maintain this handbook and the SharePoint copy

### Change the guide with the feature

Use `docs/handbook.md` as the source of truth. Update the relevant recipe, affected file map, tests, operational checks and rollback instructions in the same review as a change. Include a version note for a changed threshold, runtime, endpoint, owner, data flow or supported environment. Reconcile the shorter guides in `docs`. Do not publish a description of an uninstalled setting as current.

Before sign-off ask a developer who did not write the change to reproduce the task from a clean checkout. Record where they stopped. Fix the instructions or example, rebuild the documents and verify the final copy. Keep actual secrets, internal correspondence, unapproved artwork, staff records, terminal captures and private backups outside the handoff.

### Regenerate the editable and fixed copies

The optional exporter uses Python 3.11 or newer and python-docx 1.2.0. These are documentation tools. Node alone is sufficient to develop the website. From the repository root on Windows run the following in a private development checkout.

```powershell
py -3 -m venv tmp/handbook-tools
$tmpPython = '.\tmp\handbook-tools\Scripts\python.exe'
& $tmpPython -m pip install python-docx==1.2.0
& $tmpPython scripts/export-handbook.py
```

The exporter writes `output/RGS-Website-Handbook.docx`. In desktop Word, select the body with Ctrl+A, press F9 to update the page references and save. Use the heading styles and linked contents to navigate. Keep the source in its existing Markdown subset of headings, short paragraphs, numbered steps, simple two- or three-column tables, links and fenced code blocks. Keep commands as text. If you add chapters, update the contents links and cross-references. A missing heading target should be corrected before release.

Open the generated document in Word. Export to PDF with headings as bookmarks, document structure tags enabled and standard quality. Save as `RGS-Website-Handbook.pdf`. Check the first and last pages, chapter links, bookmarks, table breaks, long paths and code blocks. Compare the edition and baseline in both copies. Keep generated exports out of the website build and source commits.

### SharePoint handover

1. Open the approved team document library. Use a restricted developer or operations folder. Confirm who can read, edit and share. No public sharing link is needed.
2. Upload the PDF for reading and DOCX for editable review. Use stable filenames and follow the library’s versioning policy. If metadata fields exist, record the edition, application baseline, document commit, review date and responsible team.
3. Add a link to the GitHub handbook beside the exports. A link to a particular commit preserves an audit snapshot. The link to main follows future changes.
4. Open the uploaded PDF in the SharePoint viewer and download it again. Search for `CONTACT_DAILY_LIMIT`, follow a chapter link and copy a command into a text editor to confirm punctuation. Check the Word Navigation pane. Confirm a normal team reader can open both without edit privileges.
5. If someone proposes a Word edit, review it and transfer the approved change to Markdown. Regenerate both exports and replace the library version. Avoid two independent manuals drifting apart.

### Before handing over responsibility

A new maintainer should be able to explain where each type of content is owned, run the site without keys, change and remove a local page, trace a service to its pilot and guide, run the relevant tests, identify the production SHA and explain recovery. An authorised operator should also be able to check the cap privately, recognise a feed failure, read the weekly report, pause sending and describe when another team is required.

For every release, keep the approved change request, main SHA, workflow link, installed revision, smoke results, accessibility findings, provider changes, rollback target and unresolved items together. Record role contacts in the organisation’s controlled directory so personnel changes do not leave a public document pointing at the wrong individual.
