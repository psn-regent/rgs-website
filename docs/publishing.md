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

Use an approved work email and exactly one role. Marketing manages articles. HR manages website vacancies. Editor can manage both. The [EmpSure switch](empsure.md) transfers vacancy management to the portal for every role.

```powershell
vercel env run -e production -- node scripts/staff.mjs create writer@example.org marketing
vercel env run -e production -- node scripts/staff.mjs reset writer@example.org
vercel env run -e production -- node scripts/staff.mjs remove writer@example.org
```

The CLI displays a generated password once for creation and reset. Run these commands only in a private administrator terminal. Store passwords in an approved password manager. Never send credentials in chat or include them in build logs. A reset or removal invalidates the account’s sessions.

The local editor uses SQLite if no PostgreSQL URL is configured. The production site has no filesystem fallback. Without a production database the login route is hidden and the built-in guides remain available. No user accounts are seeded on deployment.
