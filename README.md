# 5000lands.com — Full Platform (Phases 1–4)

> **Voice & Video-Powered Land Discovery Platform** — Next.js 14 + Vercel Postgres + Vercel Blob + Vercel KV

Production-ready SaaS platform with phone-OTP authentication, KYC verification, listings, buyer-seller-agent flows, and a roadmap covering 4 phases of development.

---

## ✨ What's Included (Phase 1 — LIVE)

| Feature | Status |
|---|---|
| 📱 Phone-OTP login & registration | ✅ |
| 🆔 3-step KYC verification (ID, Address, Selfie) | ✅ |
| 🏞️ Land listings (CRUD + search + filters) | ✅ |
| 🔐 Role-based access (Buyer / Seller / Agent / Admin) | ✅ |
| 📤 File uploads to Vercel Blob (photos, docs) | ✅ |
| 💬 Buyer → Seller inquiries | ✅ |
| 📊 Role-specific dashboards | ✅ |
| 🛡️ JWT session middleware | ✅ |
| 🗄️ Vercel Postgres with auto-migrations | ✅ |

## 🛣️ Roadmap

| Phase | Scope | Status |
|---|---|---|
| **1 — MVP** | Auth, KYC, Listings, Search, Inquiries | ✅ LIVE |
| **2 — Voice + AI** | Voice posting (Whisper), AI matching, Auto videos, OCR | ✅ LIVE |
| **3 — CRM + Growth** | Agent Lead CRM, WhatsApp, Razorpay, Featured listings, Saved searches | ✅ LIVE |
| **4 — Scale** | Cron workers, Admin console, Market intelligence, Agent analytics, Bulk import, Email digests | ✅ LIVE |

---

## 📁 Project Structure

```
5000lands-full/
├── app/
│   ├── api/                          # API routes (serverless)
│   │   ├── auth/{register,login,verify-otp,logout,me}/
│   │   ├── kyc/                      # KYC submit/status
│   │   ├── listings/                 # CRUD + search
│   │   │   └── [id]/                 # Single listing detail/edit/delete
│   │   ├── inquiries/                # Buyer-seller messages
│   │   ├── upload/                   # Vercel Blob uploader
│   │   ├── waitlist/ · contact/ · health/
│   ├── auth/{login,register}/        # Auth pages
│   ├── dashboard/{buyer,seller,agent}/  # Role-specific dashboards
│   ├── kyc/                          # KYC multi-step form
│   ├── listings/                     # Public listings
│   │   ├── new/                      # Create listing (4-step)
│   │   └── [id]/                     # Listing detail page
│   ├── onboarding/                   # Post-register welcome
│   ├── globals.css · layout.tsx · page.tsx
├── components/
│   ├── shared/{Logo,DashSidebar}.tsx
│   ├── listings/InquiryButton.tsx
├── lib/
│   ├── db.ts                         # Vercel Postgres client
│   ├── auth.ts                       # JWT session helpers (jose)
│   ├── otp.ts                        # OTP via Vercel KV + MSG91
│   ├── validation.ts                 # Zod schemas
│   └── api.ts                        # Response helpers
├── db/migrations/001_init.sql        # 11-table schema (all 4 phases)
├── scripts/{migrate,seed}.js
├── middleware.ts                     # Route protection
├── public/assets/{logo,favicon}.svg
├── docs/{DEPLOYMENT,DATABASE,COSTS}.md
└── package.json · next.config.js · vercel.json · tsconfig.json
```

---

## 🚀 Local Development

```bash
# 1. Install
npm install

# 2. Set up env
cp .env.example .env.local
# Either link to Vercel project (recommended): vercel env pull .env.local
# Or fill in POSTGRES_URL etc. manually

# 3. Run migrations
npm run db:migrate

# 4. (Optional) Seed sample data
npm run db:seed

# 5. Start dev server
npm run dev
# → http://localhost:3000
```

**Dev OTP:** When `OTP_MODE=dev` (default), OTPs are logged to console.
When KV isn't configured, `"123456"` works as a fallback OTP.

---

## ☁️ Vercel Deployment — 9 Steps

### Step 1 · Push to GitHub

```bash
git init
git add .
git commit -m "Initial: 5000lands.com"
git branch -M main
git remote add origin https://github.com/YOUR_USER/5000lands.git
git push -u origin main
```

### Step 2 · Import project on Vercel

1. Go to https://vercel.com/new
2. Import the `5000lands` repo
3. Framework auto-detected as Next.js
4. Click **Deploy** (first build ~2 min)

### Step 3 · Create Vercel Postgres

1. Project → **Storage** tab → **Create Database** → **Postgres**
2. Name: `5000lands-db`
3. Region: **Mumbai (bom1)** for Indian users
4. Vercel auto-injects all `POSTGRES_*` env vars

### Step 4 · Create Vercel KV (required for OTP)

1. Storage → **Create Database** → **KV**
2. Name: `5000lands-kv`
3. Region: **bom1**
4. Vercel auto-injects `KV_*` env vars

### Step 5 · Create Vercel Blob (required for uploads)

1. Storage → **Create Store** → **Blob**
2. Name: `5000lands-blob`
3. Vercel injects `BLOB_READ_WRITE_TOKEN`

### Step 6 · Add custom env vars

In Settings → **Environment Variables** add:

| Name | Value | Why |
|---|---|---|
| `JWT_SECRET` | `<run: openssl rand -base64 32>` | Signs session JWTs |
| `OTP_MODE` | `production` | Send real SMS (default `dev` logs OTP) |
| `MSG91_AUTH_KEY` | from MSG91 dashboard | SMS provider |
| `MSG91_TEMPLATE_ID` | from MSG91 dashboard | Approved OTP template |
| `NEXT_PUBLIC_SITE_URL` | `https://5000lands.com` | OG metadata, etc. |
| `ADMIN_API_KEY` | strong random string | Admin endpoints |

Click **Save** → **Redeploy**.

### Step 7 · Run database migrations

```bash
npm i -g vercel
vercel link              # link local repo to Vercel project
vercel env pull .env.local
npm run db:migrate
npm run db:seed          # optional sample data
```

Verify in Storage → Postgres → Browse: you should see 11 tables.

### Step 8 · Add custom domain (5000lands.com)

1. Settings → **Domains** → add `5000lands.com`
2. Vercel shows DNS records — at your registrar add:

| Type | Name | Value |
|---|---|---|
| A | @ | `76.76.21.21` |
| CNAME | www | `cname.vercel-dns.com` |

3. Wait ~5–15 min for DNS + SSL provisioning

### Step 9 · Verify

```bash
curl https://5000lands.com/api/health
# → {"ok":true, "status":"healthy", "services":{"api":"ok","database":"ok"}}
```

Visit `https://5000lands.com`, click **Get Started**, register, verify OTP, complete KYC — and you're live.

---

## 🗄️ Database Schema (11 tables)

| Table | Purpose |
|---|---|
| `users` | All accounts — buyer/seller/agent/admin |
| `kyc_documents` | KYC submissions (ID, address, selfie) |
| `listings` | Land posts with full property details |
| `requirements` | Buyer search criteria |
| `matches` | AI-scored buyer-listing pairs (Phase 2) |
| `inquiries` | Buyer → seller inquiries |
| `agent_leads` | Agent CRM pipeline (Phase 3) |
| `saved_listings` | Favorites |
| `analytics_events` | Event tracking (Phase 4) |
| `sessions` | Active session tracking |
| `waitlist` + `contact_requests` | Pre-launch leads |

Full schema → [`docs/DATABASE.md`](docs/DATABASE.md)

---

## 🔌 API Endpoints

### Public
| Method | Path | Purpose |
|---|---|---|
| GET | `/api/health` | DB + API health |
| POST | `/api/waitlist` | Email signup |
| POST | `/api/contact` | Demo request |
| GET | `/api/listings` | Search listings (filters) |
| GET | `/api/listings/:id` | Single listing |

### Auth
| Method | Path | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create account + send OTP |
| POST | `/api/auth/login` | Send OTP to existing user |
| POST | `/api/auth/verify-otp` | Verify OTP, set session |
| POST | `/api/auth/logout` | Clear session |
| GET | `/api/auth/me` | Current user info |

### Authenticated
| Method | Path | Purpose |
|---|---|---|
| POST | `/api/kyc` | Submit KYC documents |
| GET | `/api/kyc` | KYC status |
| POST | `/api/listings` | Create listing (seller/agent + KYC verified) |
| PATCH | `/api/listings/:id` | Update own listing |
| DELETE | `/api/listings/:id` | Delete own listing |
| POST | `/api/inquiries` | Send inquiry on a listing |
| GET | `/api/inquiries` | List inquiries (role-aware) |
| POST | `/api/upload` | Upload file to Blob (multipart) |

---

## 💰 Vercel Costs

| Stage | Plan | Cost/mo |
|---|---|---|
| Launch (landing only) | Hobby | **$0** |
| Beta (auth + listings + KYC) | Pro | **$20** |
| 1k MAUs | Pro | **~$25** |
| 10k MAUs | Pro | **~$60** |
| 100k MAUs | Pro | **~$275–325** |

Full breakdown → [`docs/COSTS.md`](docs/COSTS.md)

---

## 🛠 Tech Stack

- **Next.js 14** — App Router, React Server Components
- **TypeScript** — strict mode
- **Vercel Postgres** — serverless Postgres (Neon-backed)
- **Vercel KV** — Redis (OTP storage, rate limiting)
- **Vercel Blob** — file storage
- **jose** — JWT (edge-compatible)
- **Zod** — input validation
- **Pure CSS** — no Tailwind dependency

---

## 🧪 Test Accounts (after seeding)

| Role | Phone | OTP (dev) |
|---|---|---|
| Seller | `9876543210` | `123456` |
| Buyer | `9876543211` | `123456` |
| Agent | `9876543212` | `123456` |
| Seller 2 | `9876543213` | `123456` |
| Admin | `9876543214` | `123456` |

---

© 2026 5000lands.com · Hosted on Vercel · Made in India 🇮🇳
