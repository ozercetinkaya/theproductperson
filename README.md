# The Product Person

Next.js + Payload CMS + PostgreSQL. Website, blog and `/admin` run in the same application. Docker Compose manages the app and database; uploaded media and database records live in persistent volumes.

## Start with Docker

Requirements: Docker Desktop / Docker Engine with Compose, and Node.js to run the setup helper. The application itself runs on Node 24.22.3 inside Docker.

```sh
npm run setup
docker compose up --build -d --wait
```

The setup helper creates `.env` with random credentials, never prints them, and preserves an existing `.env`. No npm install is needed for this two-command Docker startup.

- Website: http://localhost:3000
- Blog: http://localhost:3000/blog
- Admin: http://localhost:3000/admin
- Health: http://localhost:3000/api/health

Open `/admin` and create your own first administrator account. No shared or default password is included. Docker binds the app to `127.0.0.1`; finish account setup before exposing it through a public reverse proxy.

```sh
docker compose ps
docker compose logs --tail=100 app
```

The initial database migrations run at app startup. They preserve the public article “The Art of Software Development” and the “Today I Learned” project, including their downloaded images. These are snapshots of the existing site's public content on 27 November 2026, not demo posts. Private/unpublished records in the former backend were not available to the migration.

The old `/blog/detail?name=2`, `/blog/2`, and numeric legacy ID resolve to `/blog/the-art-of-software-development`. New slug changes retain previous addresses as permanent redirects.

## Everyday publishing

1. Open **Yazılar → Yeni oluştur**. Write an English title and summary; the URL is generated from the title if left empty.
2. Add content with the formatting toolbar: headings, lists, quotes, links, images, tables, and the **Kod bloğu** block. Upload a cover with descriptive alternative text.
3. Use the **SEO** tab to edit the search title, description and social image. The plugin includes counters and an approximate search preview; the site consumes these fields.
4. Save a draft and open the preview. Mobile, tablet and desktop sizes are available in the admin preview. Autosave preserves edits; version history supports recovery.
5. Publish when ready. Draft edits to a published article stay private until published again. Unpublishing removes the article from public pages and the sitemap.

The dashboard provides direct links to writing and media. Categories can be managed separately. **Projeler** controls portfolio content; **Site ayarları** controls site name, homepage copy, default description/social image, CV, email and LinkedIn. The public site remains English; the admin supports Turkish and English.

Media assets are public by URL. Upload only files intended for publication. The allowed formats are JPEG, PNG, WebP, AVIF, GIF and PDF, with a 10 MB limit. Images receive thumbnail, card and hero variants. Database and uploaded files survive app recreation.

## SEO and rendering

Article content and metadata are rendered on the server. The implementation provides article-specific titles/descriptions, canonical URLs, Open Graph/Twitter cards, BlogPosting/BreadcrumbList JSON-LD, sitemap and robots routes. Search results with filters are noindex; article noindex also removes it from the sitemap. Draft queries and version access require authentication, including through the REST API. Preview routes require a logged-in administrator and never enter public caches.

Public pages fetch current published data on each request, so publishing/unpublishing does not wait for a stale static cache. React request memoization avoids repeated reads within a render. Published media is resized by Payload; the article renderer does not execute stored HTML.

## Stop, restart and update

```sh
docker compose down
docker compose up -d --wait
```

`down` preserves volumes. `down -v` deletes the database and uploaded media; it is not a normal restart command.

After source changes:

```sh
node scripts/backup.mjs
docker compose up --build -d --wait
```

Migrations are checked into `src/migrations`. New schema changes require a new migration; do not edit already applied migrations in a deployed environment.

## Backups and restore

```sh
node scripts/backup.mjs
```

This creates a private `backups/<timestamp>/` containing a PostgreSQL custom-format dump and a media archive. Keep `.env` separately in private storage. Avoid editing or uploading during backup so media and content refer to the same state.

To restore, first back up the current state, stop the app, and restore the database and media from the same backup. These commands replace the target database and files; use them only for the intended restore:

```sh
docker compose stop app
docker compose exec -T db pg_restore -U productperson -d productperson --clean --if-exists < backups/CHOSEN/database.dump
docker compose run --rm --no-deps -T --entrypoint tar app -C /app/media -xzf - < backups/CHOSEN/media.tar.gz
docker compose up -d --wait
```

Restore onto a clean media volume for an exact rollback; extracting over existing media does not remove files created after the backup. Database backups can contain password hashes and must stay private.

## Deployment settings

Set `SITE_URL` to the exact HTTPS origin before public deployment. Use an HTTPS reverse proxy in front of the loopback-bound app; the database has no published port in the normal Compose setup. The application runs as a non-root user. Health checks include a database read.

Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD` and `SMTP_FROM` for password-reset email. Without SMTP, email delivery is explicitly disabled; reset links are not printed in logs. An authenticated administrator can manage accounts in the panel. If the sole administrator loses access without SMTP, configure SMTP before requesting a reset.

`PAYLOAD_SECRET` must contain at least 32 characters. Keep it stable across container restarts. If changing `APP_PORT`, also update the origin in `SITE_URL`.

## Local development

Use Node 24.22.3 as specified in `.node-version`. Start only the database with the development override:

```sh
npm run setup
npm ci
docker compose -f compose.yaml -f compose.dev.yaml up -d db
npm run db:migrate
npm run dev
```

`.env` contains the local `DATABASE_URI`; Compose injects the internal database hostname for the container. Generate types/imports after modifying CMS fields:

```sh
npm run generate
npm run payload -- migrate:create describe_the_change
npm run db:migrate
```

Schema push is disabled; development and production both use explicit migrations.

## Verification

```sh
npm run lint
npm run typecheck
npm test
```

`npm run test:e2e` uses Chrome and must target a separate fresh test database on port 3100. It creates a test administrator and article, so it refuses the default app port. Prepare an isolated env file with `SITE_URL=http://localhost:3100`, `APP_PORT=3100`, and distinct random secrets, then:

```sh
docker compose -p productperson-test --env-file /path/to/test.env up -d --wait
npm run test:e2e
```

The test checks real admin login/editor, draft privacy, unauthorized writes, publication, metadata/structured data, slug redirects, search, mobile overflow, media upload and unpublishing. It saves test screenshots and a private persistence-check fixture in ignored `test-results/`.

## Design work

[design.md](./design.md) records visual direction and product decisions. [plan.md](./plan.md) tracks remaining work. The first visual implementation is available at http://localhost:3000: a large typographic hero, portrait composition, real project and writing previews, and a shared design system across public pages. Visual choices await review with the site owner. Desktop and mobile screenshots are saved in ignored `test-results/`; `design-checks.json` records the browser checks. No production DNS or hosting changes are made by this repository setup.

## Verified locally (27 November 2026)

Production Docker build, TypeScript, ESLint, 7 unit checks and 2 Chrome end-to-end scenarios passed. Recreating both test containers preserved article data, authenticated access and the exact uploaded image bytes. A database/media backup was created successfully; a full restore drill was not performed. SMTP and production deployment remain environment setup tasks.

## Updating your CV

Open `/admin` → **Site ayarları** → **CV (PDF)**. Upload a PDF or select one from media, then save the site settings. The dedicated `/cv` page embeds this file and provides open-in-new-tab and download options. Hero, homepage résumé, About, navigation and footer links lead to `/cv`; the homepage also provides a direct download. Until a file is selected, the existing `public/ozer-resume.pdf` is used. The section is directly accessible at `/#cv`.

## Railway

Deployment configuration and exact environment/storage requirements are in [RAILWAY.md](./RAILWAY.md). Railway uses the Dockerfile and `/api/health`. The media startup script handles root-owned mounts and drops to UID 1001. First-admin bootstrap prevents an unclaimed public installation; existing administrators are preserved.

### Product Notes subscriptions and blog subdomain

`/subscribe` collects explicitly consented email addresses into **Admin → Aboneler**. Public collection read/write is denied; the signup endpoint validates consent and email, deduplicates addresses, and uses a bounded per-process abuse guard plus a honeypot. Duplicate requests never reactivate an unsubscribed address. No subscriber address or membership status is returned to the public.

This is a subscriber list, not a bulk email sender. Contact-based opt-out/removal is stated on the form. Admins can set a record to `Abonelikten ayrıldı` or delete it on request. Do not include those records in future sends. Before adding a sending provider, add its unsubscribe handling and delivery controls; no third-party email or Beehiiv account is currently required.

Optional runtime `BLOG_URL=https://blog.theproductperson.com` enables the separate blog host on the **same** application. Keep it blank until both hosts have working DNS and HTTPS. See [BLOG-DOMAIN.md](BLOG-DOMAIN.md) for URL mappings, SEO analysis and the launch checklist.
