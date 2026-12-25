# Amrut Achari — Interactive Personal Portfolio

A warm, editorial, and interactive personal portfolio built for **Amrut Achari** (Frontend Developer & Creative Technologist, BCA student from Karnataka, India) using Next.js App Router, TypeScript, Tailwind CSS, GSAP ScrollTrigger, Motion, Lenis, HTML5 Canvas API, Supabase, and Resend.

---

## 1. Architecture Overview

```text
src/
├── app/
│   ├── page.tsx                  # Home (Hero, Drawing Canvas, Marquee, Services, Stacking Projects, Bento, Contact)
│   ├── layout.tsx                # Root layout (Google Fonts, zero-flash theme script, SEO, JSON-LD, Lenis, Cursor)
│   ├── globals.css               # Design tokens, fluid clamp() typography, theme variables, marquee keyframes
│   ├── work/page.tsx             # Projects archive with category filtering
│   ├── work/[slug]/page.tsx      # Dynamic data-driven case study pages
│   ├── about/page.tsx            # About Me, timeline, interactive 6-step workflow, resume download
│   ├── playground/page.tsx       # Sandboxed HTML/CSS/JS editor, palette/gradient studio, motion experiments
│   ├── contact/page.tsx          # Dedicated Contact page
│   ├── api/contact/route.ts      # Zod validation + rate limit + Supabase insert + Resend email
│   ├── api/github/route.ts       # Live GitHub API activity proxy
│   ├── not-found.tsx             # Custom animated 404 page
│   ├── sitemap.ts & robots.ts    # SEO metadata routes
├── components/
│   ├── animations/               # CustomCursor, ScrollProgress, InitialLoader, PageTransition
│   ├── canvas/                   # Full HTML5 Canvas whiteboard (16 tools + undo/redo + PNG + localStorage)
│   ├── contact/                  # ContactFormSection with client/server validation
│   ├── hero/                     # HeroSection with rotating sticker word & character reveal
│   ├── layout/                   # EditorialFooter with IST clock & signature SVG
│   ├── navigation/               # FloatingNavbar capsule + mobile drawer
│   ├── playground/               # Sandboxed iframe editor & visual tools
│   ├── projects/                 # Stacking cards, bespoke product mockups, interactive architecture diagram
│   ├── providers/                # ThemeProvider (View Transitions API) & SmoothScrollProvider (Lenis + GSAP)
│   ├── sections/                 # SkillsMarquee, WhatIDoSection, BentoExpertiseSection
│   └── ui/                       # MagneticButton, CharacterReveal
├── data/
│   ├── profile.ts                # Centralized personal info, bio, socials, resume path, timeline
│   ├── projects.ts               # Editable project details, status, implemented vs planned features
│   ├── services.ts               # 8 core services
│   └── skills.ts                 # Marquee skills & Bento tech groups
├── hooks/                        # useMediaQuery, useScrollDirection
├── lib/                          # Supabase server client, Zod contact schema, rate limiter, formatters
└── types/                        # Strict TypeScript interfaces
```

---

## 2. Local Installation

### Prerequisites
- Node.js `18.18+` (Node `20+` recommended for Vercel and latest Supabase packages)
- npm `10+`

### Setup
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

---

## 3. Supabase Setup (`contact_messages`)

1. Create a project in [Supabase](https://supabase.com/).
2. Open the **SQL Editor** and run [`supabase/migrations/001_create_contact_messages.sql`](./supabase/migrations/001_create_contact_messages.sql).
   This creates `public.contact_messages` (`id`, `name`, `email`, `subject`, `message`, `created_at`, `status`) with strict Row Level Security enabled so anonymous clients cannot read or mutate records directly.
3. Copy your Project URL and **Service Role Key** into `.env.local`:
   ```env
   SUPABASE_URL=https://your-project-id.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
   ```
   *(Never expose `SUPABASE_SERVICE_ROLE_KEY` in client components or `NEXT_PUBLIC_` variables.)*

---

## 4. Resend Setup (Email Notifications)

1. Create an API key in [Resend](https://resend.com/).
2. Add your server-only credentials to `.env.local`:
   ```env
   RESEND_API_KEY=re_your_resend_api_key
   RESEND_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
   CONTACT_RECIPIENT_EMAIL=your-actual-email@example.com
   ```
3. For custom sender domains in production, verify your domain in the Resend dashboard and update `RESEND_FROM_EMAIL`.

---

## 5. Customizing Personal Information, Photos & Resume

All content is centralized in `src/data/`:

- **Profile, Bio, Social Links, Availability & Timeline:** Edit [`src/data/profile.ts`](./src/data/profile.ts).
  - Add your avatar/portrait image under `public/images/` and set `avatarImage` / `portraitImage` (e.g., `"/images/portrait.webp"`).
  - Add your resume PDF under `public/resume/` and set `resumePath` (e.g., `"/resume/amrut-achari-resume.pdf"`).
  - Update `socials.github` and `socials.linkedin` with your real profile URLs and set `configured: true`.
  - Set `NEXT_PUBLIC_GITHUB_USERNAME` in `.env.local` to enable live GitHub API activity in the Bento Grid.
- **Projects & Case Studies:** Edit [`src/data/projects.ts`](./src/data/projects.ts) to update project `status`, `githubUrl`, `liveDemoUrl`, `implementedFeatures`, and `plannedFeatures`.
- **Services & Skills:** Edit [`src/data/services.ts`](./src/data/services.ts) and [`src/data/skills.ts`](./src/data/skills.ts).

---

## 6. Verification & Testing

```bash
npm run typecheck   # TypeScript strict check
npm run lint        # Next.js ESLint check
npm run build       # Production build verification
npm run start       # Serve production build locally
```

---

## 7. GitHub & Vercel Deployment

### Push to GitHub
```bash
git init
git add .
git commit -m "feat: initial production portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### Deploy on Vercel
1. Import your GitHub repository at [vercel.com/new](https://vercel.com/new).
2. Add all variables from `.env.example` in **Project Settings → Environment Variables**.
3. Set `NEXT_PUBLIC_SITE_URL` to your production domain (e.g. `https://amrutachari.vercel.app`).
4. Deploy! Vercel automatically builds Next.js App Router routes and serverless API endpoints.
