# Production deployment

Target: a single Hostinger KVM VPS (Debian 13), fronted by Caddy for
automatic HTTPS, running the Next.js app as a Docker container pulled from
GitHub Container Registry (GHCR). Deploys run only from
`.github/workflows/deploy.yml`, which only triggers on a push to `main`.

Nothing here has been run against the live server. These are the one-time
steps to do yourself before the first deploy; after that, every push to
`main` deploys automatically.

## 0. Fix the DNS mismatch first

The domain's A record currently points to `2.57.91.91`. The VPS control
panel reports its own address as `2.25.107.233`. Confirm the VPS's real
public IP (`curl -4 ifconfig.me` from an SSH session on the box) and point
both the `@` A record and the `www` CNAME target at that address. Caddy
cannot obtain a certificate, and nothing will be reachable at the domain,
until this resolves and propagates.

## 1. Harden the VPS (one time, as root)

```sh
ssh root@<VPS_IP>
apt update && apt upgrade -y
apt install -y ufw fail2ban unattended-upgrades

# Deploy user — nothing deploys as root from here on
adduser deploy
usermod -aG sudo deploy

# Docker
curl -fsSL https://get.docker.com | sh
usermod -aG docker deploy

# Firewall: only SSH, HTTP, HTTPS
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw enable

# fail2ban's default sshd jail is enough to stop brute-force SSH attempts
systemctl enable --now fail2ban

# Unattended security patches
dpkg-reconfigure --priority=low unattended-upgrades
```

Generate a dedicated deploy keypair **on your own machine** (not on the
server) and authorize it for the `deploy` user only:

```sh
ssh-keygen -t ed25519 -C "github-actions-deploy" -f deploy_key
ssh-copy-id -i deploy_key.pub deploy@<VPS_IP>
```

Then lock SSH down, as root, in `/etc/ssh/sshd_config`:

```
PermitRootLogin no
PasswordAuthentication no
```

`systemctl restart sshd`. From this point `root@` login over SSH no longer
works at all — only `deploy@` with the key.

## 2. Make the GHCR image pullable

After the first successful `build-and-push` run, the package will exist at
`ghcr.io/<owner>/<repo>`. Easiest and recommended: open the package on
GitHub → **Package settings → Change visibility → Public**. The image has
no secrets baked into it (runtime config comes from `.env` on the server),
so there's nothing sensitive to protect by keeping it private, and this
avoids storing a long-lived registry credential on the VPS at all.

If you'd rather keep it private, log in once on the VPS as `deploy` with a
PAT scoped to `read:packages` only, and it persists in
`~/.docker/config.json`:

```sh
docker login ghcr.io -u <github-username>
```

## 3. Lay down the server-side files (as `deploy`, one time)

```sh
sudo mkdir -p /opt/persevereprecision
sudo chown deploy:deploy /opt/persevereprecision
cd /opt/persevereprecision
```

Copy `docker-compose.yml` and `Caddyfile` from this repo onto the server at
that path (scp, or paste them — they don't need the rest of the source
tree; the app itself comes from the prebuilt image). Edit
`docker-compose.yml` and replace `ghcr.io/OWNER/REPO:latest` with your real
`ghcr.io/<owner>/<repo>:latest`.

Create `/opt/persevereprecision/.env` (never committed, mode 600):

```sh
cat > .env <<'EOF'
CONTACT_WEBHOOK_URL=
CONTACT_WEBHOOK_TOKEN=
EOF
chmod 600 .env
```

Fill in your real contact-delivery endpoint when you have one; until then
the contact form correctly shows "delivery unavailable" instead of lying
about success.

Bring it up:

```sh
docker compose up -d
```

Caddy requests and renews its own certificate automatically the first time
it sees traffic on ports 80/443 for the domain in the `Caddyfile`, as long
as DNS is already pointing at this server (step 0).

## 4. GitHub repository secrets

Settings → Secrets and variables → Actions:

| Secret | Value |
| --- | --- |
| `VPS_HOST` | the VPS's public IP or hostname |
| `VPS_USER` | `deploy` |
| `VPS_SSH_KEY` | the **private** half of the deploy keypair from step 1 |
| `VPS_PORT` | `22` (or your custom SSH port, if changed) |

`GITHUB_TOKEN` is automatic — no secret needed for the GHCR push itself.

Optionally, turn `production` into a protected GitHub Environment
(Settings → Environments) if you want a manual "approve" click before
every live deploy, on top of the `main`-only trigger.

## 5. Recommended, outside this repo

- Put the domain behind Cloudflare (free plan) with the proxy (orange
  cloud) on. This hides the origin IP, adds a WAF and DDoS protection in
  front of the VPS for zero ongoing maintenance, and gives you an
  "Under Attack Mode" switch if it's ever needed. It also means the
  firewall on the VPS can eventually be tightened to only accept
  80/443 from Cloudflare's published IP ranges.
- Hostinger's panel snapshot/backup feature, scheduled weekly, as a
  separate safety net from anything in this repo.
