# Railway deployment

## Services

- **web:** this repository's root `Dockerfile` and `railway.json`.
- **Postgres:** Railway's PostgreSQL service in the same project/environment.
- **Media volume:** mount at `/app/media` on web. Use one web replica with this local media store.

The repository root is `theproductperson/` locally; the GitHub repository itself already starts at this directory. Use `/` as the Railway root directory for that repository.

`railway.json` selects Docker, checks `/api/health` (including database initialization), allows 300 seconds for the initial migrations, and restarts failed deployments. Keep the Docker start command; do not replace it with `npm start`.

## Web service variables

| Variable | Value |
| --- | --- |
| `DATABASE_URI` | `${{Postgres.DATABASE_URL}}` — adapt the service name if different |
| `SITE_URL` | `https://theproductperson.com` for production. Use the exact generated HTTPS origin for staging. |
| `PAYLOAD_SECRET` | Unique random secret, at least 32 characters; keep stable |
| `MEDIA_DIR` | `/app/media` |
| `PORT` | `3000`; use the same target port for public networking |
| `RAILWAY_RUN_UID` | `0` for volume initialization; the startup script drops to UID/GID 1001 before serving requests |
| `INITIAL_ADMIN_EMAIL` | Site owner's admin email |
| `INITIAL_ADMIN_PASSWORD` | Unique random password, at least 20 characters |

Railway mounts volumes as root. `scripts/start.mjs` prepares the media mount, drops privileges, checks write access, and starts Next.js. Ordinary local Compose still starts directly as UID 1001. [Railway volume permissions](https://docs.railway.com/volumes#permissions).

On Railway, Payload refuses initialization when there are no administrators and initial credentials are missing. When configured, it creates the first admin before a healthy deployment is exposed. Existing users and passwords are never overwritten. Remove the two `INITIAL_ADMIN_*` variables after the first successful login; keep `PAYLOAD_SECRET`.

SMTP variables remain optional for the site, but are required for password reset emails. See `.env.example`.

## Deployment order

1. Authenticate to the intended Railway account and select/create the project.
2. Create Postgres and web; attach the media volume before the first app start.
3. Configure secrets and initial administrator credentials without putting them in source control or chat.
4. Allocate a Railway domain on port 3000 for staging. Set the production `SITE_URL` to `https://theproductperson.com`.
5. Deploy the current working tree with the CLI, or push the reviewed source to a connected GitHub branch and deploy that exact commit. The repository currently contains uncommitted implementation changes; deploying the old remote branch would omit this work.
6. Confirm health, admin login, published article, project, images, CV viewing/downloading, canonical URLs and sitemap.
7. Enable scheduled database/media volume backups. Remove initial bootstrap credentials after login.
8. Add the custom domain, apply Railway's displayed DNS records, and update `SITE_URL` to the final HTTPS origin. Confirm HTTPS and redirects before retiring the old hosting.

Initial schema/data migrations run during Payload initialization. Do not put them in a Railway pre-deploy command: the seed migrations write files and Railway mounts the media volume only at runtime. [Railway volume availability](https://docs.railway.com/volumes#volume-availability).

## Existing content

Local inspection before deployment found 0 admins, 1 post, 1 project and 2 media records. Those original public contents are already included in the migrations. If local content changes before deployment, take a new database/media backup and migrate it instead of relying on the initial seed. The bundled existing CV remains the fallback until the owner uploads a new PDF.

This document is deployment preparation, not confirmation of a Railway release. Record the actual project, deployment URL and verification outcome only after they exist.

## Local rehearsal — 28 November 2026

Production Docker build, TypeScript, ESLint and 11 automated checks passed. A fresh isolated database and root-owned empty media volume were used with Railway-like environment variables. The web server ran as UID/GID 1001. Admin bootstrap/login, seeded content, PDF upload and byte-for-byte download passed. Recreating both containers preserved the admin, records and PDF; no seed duplicates appeared. A backup of the original local environment was also taken. These are local rehearsal results, not a live Railway deployment.
