# EmpSure publishing on Regent

See [chapter 09](handbook.md#09-publish-through-empsure) for the full field contracts, safe VM diagnostic and withdrawal checks.

EmpSure owns access, approvals and storage. The website reads public snapshots over HTTPS on each request. It has no staff login, publishing database or write access to EmpSure. A visitor can refresh an open page to see the latest changes.

## Publishing a role

1. In EmpSure open **Hiring & onboarding → Openings**. Edit an open role with available places.
2. Enable **Publish on RGS website**. Supply a location, a public description and application instructions. Save the opening.
3. Open [Careers](https://website.rgsin.com/careers#opportunities) and check **Open roles**. To remove the listing, turn off publication, pause or close it. Expiry and filling the last place also remove it. The closing day is inclusive in India. Reopening requires fresh approval.

The website reads `/api/public/rgs-vacancies` and rechecks the approval flag, status, capacity and closing date. Only the title, location, public text including application instructions, closing date and listing ID reach the template. The website does not accept applications. If the feed fails it offers a contact option.

## Publishing an article

In EmpSure open **RGS Insights**. Super Admins can grant writer or publisher access under **Manage access**. Writers can edit drafts. Publishers can publish and withdraw. Saving a new draft of an existing post leaves the published version intact.

Use the approved cover catalogue and only a public byline. Leave the byline blank to use Regent Global Services. Start with an introduction, add at least one H2 section and put text under each heading. The public layout supports H3 subsections, paragraphs, lists, quotes, line breaks, emphasis and HTTPS or site-relative links.

The website reads `/api/public/rgs-insights`. The latest articles appear first on [Insights](https://website.rgsin.com/insights) and fill the three homepage cards before the original guides. Each article has its own `/insights/<slug>` page, optional related service, metadata, publication date, estimated reading time and section links. Withdrawal removes the page and sitemap entry. The nine original guides remain available from `src/content/articles.ts` even if EmpSure is unavailable. Their slugs are reserved.

## Server configuration

The fixed API origin is `https://portal.rgsin.com`. Each feed needs its own random credential of at least 32 characters. Keep both entirely server-side. Never use a personal login or a public Next.js variable. The API and the site share each value under the following names.

| Purpose | EmpSure API | RGS server |
| --- | --- | --- |
| Openings | `RGS_JOBS_FEED_TOKEN` | `EMPSURE_FEED_TOKEN` |
| Posts | `RGS_INSIGHTS_FEED_TOKEN` | `EMPSURE_INSIGHTS_FEED_TOKEN` |

The legacy setting `EMPSURE_PUBLIC_JOBS_URL` is optional. If present it must be exactly `https://portal.rgsin.com/api/public/rgs-vacancies`. Redirects, unexpected response formats and duplicate IDs or slugs are rejected. Requests time out after four seconds. Each feed is limited to 12 MiB. No previous snapshots are replayed.

## VM operations

The website workflow supplies application source. The host keeps its own pinned Compose controls. [One-time activation](../scripts/activate-feeds.py) is for the public rgntweb stack with the existing contact, PITR and Deployment Centre overlays. Run the reviewed script on the VM with sudo in a maintenance window. It checks the deployment lock, running services, image tags and settings. It creates a private recovery directory under `/opt/rgntweb/shared`, generates separate credentials in `vm.env`, and maps them to the website service under `services.rgs.environment` in the active `public.yml`. Docker compares a preview before any live write. Only the API and RGS website containers are recreated. A failed rollout or authenticated probe restores the previous files and affected containers.

The script refuses to replace existing keys. Keep the two environment mappings when replacing pinned VM controls. To disable a feed remove its key from the root-only `vm.env` during maintenance. To rotate it, replace only that key with a fresh random 32-byte hex value. Use the existing managed deployment procedures to refresh the API and RGS services and verify both. Do not restore an old copy of the full environment after unrelated configuration changes.

## Verification

- Run `npm.cmd run typecheck`, `npm.cmd run build` and `npm.cmd test -- tests/feeds.spec.ts tests/public.spec.ts tests/explorers.spec.ts`. The browser tests use a separate local server and synthetic data. The feed test requires loopback port 3241 in addition to 3240.
- Check that the public website revision matches the VM package. Verify authenticated feed counts from the website container, then check Careers and Insights. Zero is a valid count. Never paste raw API responses or environment files into chat.
- To verify an actual publication, use approved public content. Compare the public role or post with its portal snapshot, then check an authorised edit or withdrawal. A withdrawn article should be absent from Home, Insights and the sitemap, and its detail URL should return 404.
