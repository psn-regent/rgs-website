# Vacancy publishing

The website works independently in local publishing mode. It can switch to a server-side feed when a dedicated endpoint has been implemented and approved in EmpSure. It never needs employee login credentials or access to the recruitment workspace.

## Portal change required before switching

Use a separate read-only route with explicit approval per vacancy. Keep the internal hiring endpoint private. Its result contains candidate, interview and employee information. Do not pass it to this application.

1. Give HR a website publication switch, off by default. Store an approved public job description, location and contact or application instructions separately from internal notes.
2. Return only openings approved for publication, with status Open, a future or current closing day or no closing date, and remaining places. Derive filled from completed hires. Exclude withdrawn postings immediately.
3. Use HTTPS and a narrowly scoped server credential where needed. Confirm that an unauthorised or misconfigured caller cannot retrieve internal recruitment data.
4. Test with synthetic jobs in staging. Compare jobs in both systems at publication, pause, expiry, final hire and closure.

The expected JSON is shown below. This example is test data.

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

## Configuration

Set the server environment variable `EMPSURE_PUBLIC_JOBS_URL` to the HTTPS endpoint. If it needs a bearer token, set `EMPSURE_FEED_TOKEN` on the server only. Restart Next.js. No secrets belong in public environment variables or the repository.

[src/lib/vacancies.ts](../src/lib/vacancies.ts) checks the response shape, publication flag, date in Asia/Kolkata, status and remaining places. It rejects unexpected fields and redirects. Each server render requests current data. A failed response shows a contact option and never reintroduces stored jobs from the other mode.

Configuring the feed disables local vacancy publishing and hides local vacancies. Article publishing continues independently. Before rolling back, review any previously published local records. Unset the URL and token and restart the server to resume local mode.
