# Deployment

This site is a **Next.js 15** app deployed on **Vercel**, with **GitHub Actions**
running quality gates on every push and pull request.

## How it works

| Stage | Runs on | What it does |
| --- | --- | --- |
| **CI** (`.github/workflows/ci.yml`) | Every push to `main` + every PR | `npm ci` → `typecheck` → `lint` → `build` |
| **Preview deploy** | Every PR / branch push | Vercel builds a unique preview URL (via its Git integration) |
| **Production deploy** | Every push to `main` | Vercel builds and promotes to production |

CI and Vercel run independently. CI is the correctness gate; Vercel does the
actual deploy. A red CI run does not block the Vercel deploy by default — enable
branch protection (below) if you want merges gated on green CI.

## One-time setup

### 1. Create the GitHub repo and push

```bash
# From the project root
gh repo create vishnutej-dev --private --source=. --remote=origin
git add -A
git commit -m "chore: add CI/CD and deployment config"
git push -u origin main
```

> No `gh`? Create the repo in the GitHub UI, then:
> `git remote add origin git@github.com:<you>/vishnutej-dev.git && git push -u origin main`

### 2. Connect Vercel

1. Go to <https://vercel.com/new> and **import** the GitHub repo.
2. Framework preset auto-detects as **Next.js** — leave build/output settings default.
3. Set the **Node.js version to 20.x** in *Project Settings → General* (matches `.nvmrc`).
4. Add environment variables (see below) in *Project Settings → Environment Variables*.
5. Deploy. Vercel now auto-deploys on every push and opens a preview per PR.

### 3. Environment variables

The contact form (`/api/contact`) uses [Resend](https://resend.com). It degrades
gracefully when these are unset (logs instead of sending), so they are optional
for previews but required for production email.

| Variable | Purpose | Where |
| --- | --- | --- |
| `RESEND_API_KEY` | Resend API key for sending contact emails | Vercel (Production, Preview) |
| `CONTACT_TO_EMAIL` | Address that receives contact submissions | Vercel (Production, Preview) |

Locally these live in `.env.local` (git-ignored). **Never commit secrets** —
`.gitignore` already excludes `.env*`.

### 4. (Optional) Require green CI before merge

*GitHub → Settings → Branches → Add rule* for `main`:
- ✅ Require status checks to pass → select **Typecheck, Lint & Build**
- ✅ Require branches to be up to date before merging

## Local commands

```bash
npm run dev        # start dev server
npm run typecheck  # tsc --noEmit
npm run lint       # eslint .
npm run build      # production build (what CI + Vercel run)
```

## Custom domain

Add your domain in *Vercel → Project → Settings → Domains* and follow the DNS
instructions. Vercel provisions HTTPS automatically.
