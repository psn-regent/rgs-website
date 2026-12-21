# Publishing vacancies from EmpSure

The RGS website reads a fresh list each time the server renders Careers. The portal owns the approval decision. No sync worker, job import or shared user database is required.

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

Review and withdraw any old site-managed vacancies before switching. Set the two website variables in Vercel production and redeploy. With the URL configured, site-managed vacancies and job editing are hidden for every role, including editors. Blogs remain independent. The [reader](../src/lib/vacancies.ts) checks the fields again and returns only title, location, public description, closing date and ID to Careers. Visitors see changes on their next page request. If the feed fails, Careers offers a contact option and does not republish old vacancies.

A rollback to website-managed vacancies requires removing both variables and redeploying. Review the old listings first, as any published ones that have not expired would become visible again.
