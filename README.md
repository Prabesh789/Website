# Prabesh Rai — Portfolio Website

Personal portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**, replacing the legacy Flutter Web implementation (preserved on the `legacy-flutter` branch / `v1-flutter-archive` tag).

## Features

- **Unified Responsive Layout:** Full content parity across desktop, tablet, and mobile (including Experience, Education, Certifications, and Volunteering on mobile).
- **Interactive Project Showcase & Case Studies:** Filterable project grid (`Data & BI`, `ML & EDA`, `Mobile & Research`), dedicated `/projects/[slug]` case studies, and on-demand interactive Power BI report embeds.
- **Print-Ready Resume (`/resume`):** ATS-friendly web resume with one-click Print / Save as PDF.
- **Dark & Light Mode:** System-aware theme toggle with zero flash on load.
- **Validated Contact API (`/api/contact`):** Zod-validated Node.js Route Handler with honeypot spam protection, Formspree delivery, and Vercel Custom Metrics (`contact.submitted`, `contact.duration_ms`).
- **SEO & Performance:** Native HTML semantics, `next/image` AVIF/WebP optimization, `next/font`, dynamic Open Graph image, `sitemap.xml`, `robots.txt`, and `Person` JSON-LD.

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

```bash
npm run typecheck
npm run lint
npm run build
```

## Hosting with Vercel + Cloudflare

1. **Vercel:** Import `Prabesh789/Website` in Vercel (Next.js auto-detected) and set `NEXT_PUBLIC_SITE_URL` (plus optional `FORMSPREE_ENDPOINT`) in Project Settings → Environment Variables.
2. **Custom Domain in Vercel:** Add your apex domain (`yourdomain.com`) and `www.yourdomain.com` under Project Settings → Domains to get the exact `A` and `CNAME` records.
3. **Cloudflare DNS:** Add those records in Cloudflare DNS.
   - **Recommended:** Set proxy status to **DNS Only (Grey Cloud)** to use Vercel's native Edge CDN and automatic SSL while keeping Cloudflare DNS and free **Cloudflare Email Routing**.
   - **If Proxied (Orange Cloud):** Verify SSL with Grey Cloud first, set Cloudflare SSL/TLS to **Full (Strict)**, and keep Rocket Loader disabled.
