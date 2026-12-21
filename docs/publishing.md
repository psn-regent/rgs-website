# Production publishing

Use a dedicated PostgreSQL database for the RGS website. Keep it separate from EmpSure and avoid copying local editor databases to the cloud. Staff accounts and articles are managed independently of recruitment.

## Connect storage

1. In the RGS Vercel team, provision a dedicated Neon database for `rgs-website` after the account owner approves the provider terms and plan. Choose production only, use the prefix `RGS` and disable the optional authentication and realtime products. The website uses its own role-based accounts. Use the pooled PostgreSQL connection string for `RGS_DATABASE_URL`. For another PostgreSQL provider, configure the same server variable. Keep secrets out of Git, frontend variables, preview builds and shell history.
2. In a private terminal with the Vercel CLI linked to the RGS production project, initialise the empty database. The CLI passes project variables to the command without saving a local environment file.

```powershell
vercel env run -e production -- node scripts/staff.mjs init
```

The command requires `RGS_DATABASE_URL`, creates missing tables and verifies access without adding an account. Repeating it preserves existing records. Schema changes beyond initial creation require an explicit migration. Use a database owner for provisioning. If supplying a restricted runtime role separately, grant it only the necessary table operations and identity sequence access.

3. Redeploy through the GitHub workflow. Verify the footer link, /studio, Insights, the sitemap and Careers. Verify backup and restore arrangements with the account owner before relying on the database for editorial work.

## Staff accounts

The first super admin is provisioned privately with the CLI. A singleton database record prevents a second super admin. The owner uses **Staff login → Manage users** to create staff accounts, change roles, reset passwords and remove access. A super admin cannot change or remove their own privileges through the website. Everyone can use **Change password** to change their own password. Website role changes and password changes revoke active sessions.

Use an approved work email and exactly one role. Marketing and Editor both have article publishing access. Legacy HR accounts have no publishing permissions. Assign an article role only to approved authors. Vacancy management belongs to EmpSure. The [feed](empsure.md) remains off until the portal is deployed.

```powershell
vercel env run -e production -- node scripts/staff.mjs create writer@example.org marketing
vercel env run -e production -- node scripts/staff.mjs reset writer@example.org
vercel env run -e production -- node scripts/staff.mjs remove writer@example.org
```

The CLI displays a generated password once for creation and reset. Run these commands only in a private administrator terminal. Store passwords in an approved password manager. Never send credentials in chat or include them in build logs. A reset or removal invalidates the account’s sessions.

The local editor uses SQLite if no PostgreSQL URL is configured. The production site has no filesystem fallback. Without a production database the login route is hidden and the built-in guides remain available. No user accounts are seeded on deployment.

## Writing for Insights

1. In the article library, select **New article**. Enter the headline and check the proposed address. Studio keeps this address after the first save so published links stay valid. **Save draft** stores a private copy and returns to the library. Save before you leave. Studio does not autosave.
2. Write a short summary for the listing and the article header. Choose a topic, an approved cover and optionally a related service. Leave Author blank for Regent Global Services or enter an approved public byline.
3. Begin with an introductory paragraph. Use H2 for each section and H3 for subsections. Put text under each heading. Use the toolbar for emphasis, lists, quotations, internal paths or HTTPS links. The template sets colours, type, spacing, the H1 and the table of contents. The server validates the article structure before publication.
4. Open **Search preview** to customise the search title and meta description. Blank values use the headline and summary. Use **Preview** to review the article with the public template. The preview uses today's date until the first publication. The initial publication date stays the same through later edits.
5. Choose **Publish** to add the article to the searchable /insights library and sitemap. Reopen it from Studio for corrections. **Publish changes** replaces the public version immediately. **Unpublish and save draft** withdraws it after confirmation. Keep a separate copy of your changes if someone else has edited the same article since you opened it.

The built-in guides remain read-only in Studio. Their source is src/content/articles.ts. Article content in the database uses a versioned JSON document in the existing body column. The reader also supports the original plain text and ## headings. Production and local databases need no schema change for this release. A rollback to an older text-only renderer would require converting newly saved articles first.
