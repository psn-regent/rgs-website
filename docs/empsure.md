# EmpSure handoff

The public website has no publishing accounts or database. EmpSure owns authentication, permissions, authoring and storage. Wait for the VM and portal deployment before enabling either feed. Public guides remain in source control.

## Insights

The EmpSure development chat received the article editor and workflow requirements. The prior editor is available for reference in website commit `797d17d5a51ebbc655859f3db162aceedb331108`. Use its structured document format as a starting point. Reserve slugs already used in `src/content/articles.ts`.

Proposed read-only endpoint `GET /api/public/rgs-insights` returns an `articles` array. Each item may include the public slug, title, category, description, approved cover ID, public author, related service slug, search title and description, first publication time and structured document. Confirm the contract before integration. Keep drafts, staff identities, permissions, private content and secrets inside EmpSure. Keep typography and page structure in the front end. Check publication, edits, withdrawal and sitemap changes before launch.

## Vacancies

Once EmpSure is deployed and connected, the RGS website reads a fresh list each time the server renders Careers. Until then, Careers shows no openings. The portal owns the approval decision. No sync worker, job import or shared user database is required.

## Portal implementation and rollout

The expected endpoint is `GET /api/public/rgs-vacancies` on the deployed EmpSure API. Confirm this endpoint is available before enabling the feed. Keep the authenticated recruitment workspace private. It includes applicant, interviewer and employee information.

1. Give users who can already manage openings a **Publish on RGS website** checkbox. Leave it off for all existing and new openings. Require a location and separate public description with application instructions when checked. Never prefill it from internal notes.
2. Return only approved open roles with remaining places. Count completed hires on the server. Omit expired roles after their closing day in India, and omit closed, paused, filled or withdrawn roles immediately. Turn approval off on closure, pause or final hire. Require fresh approval to reopen.
3. Require a dedicated random bearer credential of at least 32 characters in the API's `RGS_JOBS_FEED_TOKEN` and return `401` if unset or invalid. Use TLS and `Cache-Control: private, no-store`. Return at most 200 unique jobs with the exact fields below. Use an ISO calendar date or `null` for no closing date. No internal notes or candidate records belong in this feed.

This example is synthetic.

```json
{
  "jobs": [
    {
      "id": 7,
      "title": "Example vacancy",
      "location": "Kochi",
      "description": "Approved public description and application instructions.",
      "closing": "2099-01-01",
      "status": "Open",
      "published": true,
      "places": 1,
      "filled": 0
    }
  ]
}
```

## Website configuration

Test in isolation before switching production. Set `EMPSURE_PUBLIC_JOBS_URL` to the exact HTTPS URL with no redirects, query strings, fragments or embedded credentials. Set the server-only `EMPSURE_FEED_TOKEN` to the matching value through the secret manager. Run `npm run jobs:check` with these process variables to validate the response. This reports only the count of eligible roles. Verify one synthetic listing through publication, withdrawal, expiry, pause, closure and final hire. Remove test data before enabling the live endpoint.

Once the VM and EmpSure are ready, set the two server-only variables on the VM for the Regent website service and recreate that service. Historical website listings are retained but never displayed. The [reader](../src/lib/vacancies.ts) checks the fields again and returns only title, location, public description, closing date and ID to Careers. Visitors see changes on their next page request. If the feed fails, Careers offers a contact option and does not republish old vacancies.

To pause the feed, remove both variables and redeploy. The empty state returns without restoring historical listings.
