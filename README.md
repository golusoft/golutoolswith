# GoluToolsWith

> A premium SEO Tools SaaS platform — Next.js 15, TypeScript, Tailwind, ShadCN UI, Framer Motion, Supabase.

GoluToolsWith is a scalable SEO traffic engine: 50+ free, browser-based tools, a programmatic SEO engine, an autonomous-blogging-ready architecture, and a private admin dashboard — all designed to ship fast and rank.

## What's in here

| Layer | Stack |
| --- | --- |
| Framework | Next.js 15 (App Router) + React 19 + TypeScript |
| Styling | Tailwind CSS, ShadCN UI primitives, Framer Motion |
| Database | Supabase (PostgreSQL-compatible) |
| Hosting | Vercel (frontend) — OpenClaw runs in **private** infrastructure |
| Analytics | GA4 + Search Console + Web Vitals (RUM) |

## Quick start

```bash
# 1. install
npm install

# 2. configure
cp .env.example .env.local
# fill in NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
# ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_SESSION_SECRET, etc.

# 3. run the database migration
# Copy supabase/migrations/0001_initial_schema.sql into Supabase SQL editor.

# 4. dev
npm run dev          # http://localhost:3000
```

## Architecture

```
src/
├── app/                    Next.js App Router routes
│   ├── (public site)
│   │   ├── page.tsx        homepage
│   │   ├── tools/          listing + dynamic /tools/[slug]
│   │   ├── categories/     dynamic /categories/[slug]
│   │   ├── blog/           list + post + category + tag
│   │   ├── p/              programmatic SEO engine
│   │   ├── about/, contact/, privacy/, terms/, disclaimer/
│   │   ├── sitemap.ts, robots.ts, opengraph-image.tsx
│   ├── admin/              private dashboard (middleware-protected)
│   │   ├── login/
│   │   ├── analytics/, seo/, blog/, tools/, openclaw/, notifications/
│   └── api/                route handlers
│       ├── admin/          login + logout
│       ├── newsletter/, contact/, vitals/
├── components/
│   ├── ui/                 hand-rolled ShadCN primitives
│   ├── home/, blog/, tools/, admin/, layout/, seo/, ads/, analytics/
│   └── tools/impl/         each tool's actual interactive UI
├── lib/
│   ├── tools/              registry + categories + types + image-utils
│   ├── blog/               posts + render (custom markdown)
│   ├── programmatic/       templates for /p/[slug] variants
│   ├── seo/                metadata + JSON-LD helpers
│   ├── supabase/           browser, server, service clients
│   ├── auth/               admin HMAC cookie session
│   ├── site.ts, utils.ts
└── middleware.ts           protects /admin/**
```

## The tool registry

Every tool is one entry in [`src/lib/tools/registry.ts`](src/lib/tools/registry.ts). Listings, sitemap, internal search, JSON-LD and metadata all derive from it.

### To implement a tool

1. Set `implemented: true` on its registry entry.
2. Create `src/components/tools/impl/<id>.tsx` exporting a default React component.
3. Register it in [`src/components/tools/tool-runner.tsx`](src/components/tools/tool-runner.tsx).

### To add a brand-new tool

Append an object to the registry. The listing, category page, individual tool page, sitemap and structured data update automatically.

## Programmatic SEO

`src/lib/programmatic/templates.ts` defines variants like `compress-image-to-20kb`, `resize-image-for-passport`, `jpg-vs-webp`. Each renders a unique long-tail page that re-uses an existing tool. Add a new variant = add a new SEO landing page.

## Admin

- Login: `/admin/login`
- Dashboard: `/admin`
- Auth: HMAC-signed cookie via `ADMIN_SESSION_SECRET`. Middleware blocks unauthenticated access to `/admin/**`.
- Replace credentials before going to production. The login also rate-limits by IP.

## Security

- All admin routes guarded by `middleware.ts`.
- HTTP security headers set in `next.config.mjs` (X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy).
- Service-role Supabase key is **server-only** — never imported from a client component.
- AI scrapers (`GPTBot`, `ClaudeBot`, `CCBot`) blocked in `robots.ts`.

## Performance

- All tool processing happens client-side (Canvas / File / crypto APIs) → zero server cost per use.
- Tool implementations are dynamic-imported per route, keeping bundles small.
- Web Vitals reported to GA4 + `/api/vitals` for the dashboard.
- Static generation for tools, categories, programmatic, blog (via `generateStaticParams`).

## OpenClaw integration

OpenClaw is the **private** SEO/blogging automation backend. It must never run on Vercel or be exposed publicly. The frontend admin calls signed webhooks on `OPENCLAW_BACKEND_URL` using `OPENCLAW_API_TOKEN`. Workflow rows stream back via `openclaw_workflows` in Supabase.

## Deployment

1. Push to GitHub.
2. Connect the repo to Vercel.
3. Add every env var from `.env.example` to the Vercel project (use Production + Preview).
4. Run the SQL migration in Supabase.
5. Add your Vercel domain to Google Search Console + verify via the meta tag (`NEXT_PUBLIC_GSC_VERIFICATION`).
6. Enable AdSense once you have approval (`NEXT_PUBLIC_ADSENSE_CLIENT`).

## License

Proprietary — © GoluToolsWith.
