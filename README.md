# Chinta Bhargava Sai — Portfolio

Modern, high-performance personal portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui**.

## Features

- Fully responsive, mobile-first design
- Dark / Light mode toggle
- Framer Motion scroll animations
- Next.js Image optimization
- Contact form via Resend or Formspree
- SEO (meta tags, Open Graph, sitemap, robots.txt)
- Downloadable resume (PDF)

## Getting Started

### Prerequisites

- Node.js 18.18+ (recommended: 20+)
- npm, yarn, or pnpm

### Installation

```bash
npm install
cp .env.example .env.local
```

### Contact Form Setup (Required for email delivery)

When someone fills the contact form, details go to **your email inbox only** — not to your phone as SMS. You need to connect one service:

**Option A — Formspree (easiest, free tier available)**
1. Sign up at [formspree.io](https://formspree.io)
2. Create a form and copy your form ID
3. Add to `.env.local`:
   ```env
   FORMSPREE_FORM_ID=your_form_id_here
   ```
4. Restart the dev server — submissions will arrive at the email you used on Formspree

**Option B — Resend**
1. Sign up at [resend.com](https://resend.com) and get an API key
2. Add to `.env.local`:
   ```env
   RESEND_API_KEY=re_xxxxxxxxxxxx
   CONTACT_EMAIL=bhargavkanuchinta@gmail.com
   ```
3. Restart the dev server — submissions arrive at `CONTACT_EMAIL`

Until one of these is configured, the form will show a friendly error asking visitors to email you directly.

### Add Your Resume

Place your resume PDF at:

```
public/resume.pdf
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customization

All portfolio content lives in `src/lib/data.ts`:

- Personal info, skills, experience, projects, education, certifications
- Update project `liveUrl` fields when demo links are ready
- Replace project SVG images in `public/projects/` with screenshots

## Deploy

Deploy to [Vercel](https://vercel.com) or any Node.js host:

```bash
npm run build
npm start
```

Set environment variables in your hosting dashboard.

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Framer Motion
- next-themes
- Resend / Formspree
