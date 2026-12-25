# My Product App — local Docker production

Target: Windows + Docker Desktop, http://myproductapp/ (loopback).
The source repository is not available here. These files use the supplied development
Compose service names, PostgreSQL 17, pnpm 10.28.2, Node 24, Prisma migration layout,
upload mount, and the BFF GraphQL endpoint from package.json. YAML was parsed and the
migration script passed bash syntax checking. No Docker build or live deployment
was tested here.

## Copy files

From the project root E:\Ramu\my-product-app, back up the existing production
files outside the Docker build context before replacing them. Do not replace
docker-compose.dev.yml or any *.Dockerfile.dev, dev-entrypoint.sh, or wait-for-it.sh.
The archive contains a template .env.production; never overwrite working private
credentials without coordinating any existing production database password.

Append gitignore-append.txt to your current .gitignore, rather than replacing it.
The common .dockerignore now excludes all environment files; if a development build
used to read .env.docker directly at build time, it must instead receive the
non-secret build inputs it needs. Runtime Compose env_file continues to work.

## Frontend and build checks

Verify the existing Angular production environment file/replacement and keep its
actual exported property names. Point REST calls to /api (if the gateway has an
api prefix), GraphQL calls to /graphql, and upload URLs to /uploads if served by
the gateway. Never use container DNS names in browser-side code.
Nginx preserves the incoming REST URI. If the gateway does not use an api prefix,
add an explicit rewrite for /api before forwarding, or match the actual routes.
GraphQL at BFF :3002 is confirmed by your package.json; the REST and uploads paths
are assumptions. Static SPA only; if you use SSR or a custom outputPath adjust
the frontend Dockerfile.

The backend Dockerfile explicitly requests the production Nx configuration.
Check 'pnpm nx show project api-gateway --json' (and the other projects) if
Nx says the configuration is missing. Keep build output at the known
dist/apps/backend/<SERVICE_DIR>/main.js or change the COPY and check accordingly.
The runtime intentionally retains all pnpm root dependencies and libs so
linked Prisma clients and proto assets can resolve. It does not run Nx serve
or mount development source on Windows. Further image slimming requires testing.
If the Prisma or protobuf generation script fails, inspect the corresponding
prisma.config.ts or scripts/generate-proto.cjs rather than passing secrets at
build time. Build-only database URLs are dummy values; migrations use real
runtime environment values. If Linux cannot resolve the generated Prisma
link: dependencies, replace Windows backslashes in the five root package.json
link: paths with forward slashes, run pnpm install --lockfile-only using pnpm
10.28.2, and rebuild; keep the package and lockfile consistent.

## Generate secrets privately

Replace the placeholders with new random hexadecimal values. Do not share
the resulting file or Docker Compose config output containing secrets.
Use this PowerShell 5.1 function:

```powershell
function New-HexSecret([int]$Length) {
    $bytes = New-Object byte[] $Length
    $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
    try { $rng.GetBytes($bytes) } finally { $rng.Dispose() }
    ([BitConverter]::ToString($bytes)).Replace("-", "").ToLower()
}
$p = ".env.production"
$s = Get-Content $p -Raw
$s = $s.Replace("REPLACE_WITH_NEW_PRIVATE_HEX_PASSWORD", (New-HexSecret 32))
$s = $s.Replace("REPLACE_WITH_NEW_PRIVATE_PGADMIN_PASSWORD", (New-HexSecret 32))
$s = $s.Replace("REPLACE_WITH_NEW_PRIVATE_JWT_SECRET", (New-HexSecret 64))
Set-Content -LiteralPath $p -Value $s -Encoding ASCII
```

Only run the above with the provided placeholders. PostgreSQL initialization
creates the myprodapp superuser on a new production volume, not on an already
initialized volume. For an existing production volume, preserve credentials or
rotate the database role password in PostgreSQL; do not delete data.

## Deploy (PowerShell from repository root)

```powershell
Set-Location E:\Ramu\my-product-app
docker compose version
Get-NetTCPConnection -LocalPort 80 -State Listen -ErrorAction SilentlyContinue
$prod = @("--project-name", "myproductapp-production", "--env-file", ".env.production", "-f", "docker-compose.prod.yml")
docker compose @prod config --quiet
docker compose @prod --profile admin up -d db pgadmin
docker compose @prod ps -a
docker compose @prod exec db psql -U myprodapp -d postgres -c "SELECT datname, pg_get_userbyid(datdba) AS owner FROM pg_database ORDER BY datname;"
docker compose @prod build migrate
docker compose @prod up -d migrate
docker compose @prod logs -f migrate
```

Exit log following using Ctrl+C; inspect 'docker compose @prod ps -a'. Migrate
must exit with code 0. If previous migration already ran, migrations are safe to
re-run and deploy only pending migrations. Then:

```powershell
docker compose @prod up -d --build
docker compose @prod ps -a
docker compose @prod logs --tail 100 frontend api-gateway bff
curl.exe -I http://myproductapp/
```

Open http://myproductapp/ and test login and API requests. GraphQL requests use
http://myproductapp/graphql. The exact REST endpoint depends on your controllers.
PgAdmin is optional, at http://localhost:8081/ after starting the admin profile.
Register server db, port 5432, database postgres, username myprodapp, and your
private database password. If port 80 or 8081 is occupied, select a free port or
stop the relevant application deliberately. Do not stop development as a routine
step. If using an already-initialized production volume, first check the existing
user/password. No host PostgreSQL port is published.

For troubleshooting use 'docker compose @prod logs --tail 100 <service>'.
To stop without deleting data use 'docker compose @prod --profile admin down'.
Never use down -v unless intentionally deleting production data. Back up volumes
before updating real production data. New named volumes are initialized fresh;
no development data are imported automatically.

This is intentionally a local simulation: HTTP, localhost-only frontend/PgAdmin,
and a superuser-backed database. A public production deployment needs HTTPS,
proper restricted roles, maintained/pinned images (PgAdmin 7 is kept only for
local parity with your development setup), backups, monitoring, and secret
management.
