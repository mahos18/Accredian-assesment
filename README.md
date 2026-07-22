# Accredian — Next-Gen Enterprise Expertise

A production-quality Next.js landing page for Accredian, an enterprise training and skill-enhancement platform. Built as an internship assessment demonstrating senior frontend engineering, scalable architecture, accessibility, SEO, and premium animations.

---

## Project Overview

Accredian is a B2B SaaS-style marketing site that:

- Showcases enterprise training programs across 8 domain tracks
- Segments courses by program, industry, topic, and proficiency level
- Communicates a 3-step delivery process
- Answers FAQs with an accessible accordion
- Displays social proof via testimonials
- Captures leads via a fully-validated, accessible contact form
- Stores leads via an in-memory service (swap-ready for any DB)

---

## Tech Stack

| Concern | Tool |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Form handling | React Hook Form + Zod |
| Icons | Lucide React |
| Toast notifications | Sonner |
| Utilities | clsx + tailwind-merge |

---

## Folder Structure

```
accredian/
├── app/
│   ├── api/leads/route.ts      # POST /api/leads, GET /api/leads
│   ├── globals.css
│   ├── layout.tsx              # Root layout, metadata, JSON-LD
│   ├── page.tsx                # Home page (lazy sections)
│   ├── robots.ts               # robots.txt generator
│   └── sitemap.ts              # sitemap.xml generator
├── components/
│   ├── forms/
│   │   └── LeadCaptureForm.tsx # RHF + Zod, loading/success/error states
│   ├── layout/
│   │   ├── Navbar.tsx          # Sticky nav + animated mobile drawer
│   │   └── Footer.tsx          # Multi-column footer
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── StatsSection.tsx
│   │   ├── DomainSection.tsx
│   │   ├── CourseSegmentSection.tsx
│   │   ├── SkillEnhancementSection.tsx
│   │   ├── ProcessSection.tsx
│   │   ├── FAQSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── CTASection.tsx
│   └── ui/
│       ├── Badge.tsx
│       ├── Button.tsx
│       ├── SectionHeading.tsx
│       ├── StarRating.tsx
│       └── variants.ts         # Shared Framer Motion Variants
├── constants/
│   └── site.ts                 # Site name, URL, keywords
├── data/
│   ├── homepage.ts             # All section content (stats, cards, FAQ…)
│   └── navigation.ts           # Nav items, footer columns
├── lib/
│   └── validations.ts          # Zod schema for lead form
├── services/
│   └── leads.ts                # In-memory lead store (DB-swap ready)
├── types/
│   └── index.ts                # TypeScript interfaces
└── utils/
    └── cn.ts                   # clsx + tailwind-merge helper
```

---

## Installation

```bash
git clone <repo>
cd accredian
npm install
```

---

## Running Locally

```bash
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # ESLint check
```

---

## Environment Variables

No environment variables are required for local development. For production DB integration add:

```env
DATABASE_URL=postgres://...   # if switching to Prisma/PostgreSQL
MONGODB_URI=mongodb://...     # if switching to Mongoose
```

---

## API Routes

### `POST /api/leads`

Captures a lead from the contact form.

**Request body:**
```json
{
  "fullName": "Jane Smith",
  "companyName": "Acme Corp",
  "workEmail": "jane@acme.com",
  "phoneNumber": "+1 555 000 0000",
  "organizationSize": "51-200",
  "message": "We want to upskill our engineering team."
}
```

**Response (201):**
```json
{ "success": true, "message": "Lead captured successfully", "id": "uuid" }
```

### `GET /api/leads`

Returns all captured leads (admin use).

---

## Component Architecture

- **Server Components** for all static sections (zero JS bundle cost)
- **Client Components** only where interactivity is required: Navbar, FAQ accordion, Lead form, animations
- **Lazy loading** via `React.Suspense` + `React.lazy` for all below-the-fold sections
- **Data files** (`data/`) for all repeated content — rendered via `.map()`
- **Shared variant tokens** (`components/ui/variants.ts`) for consistent Framer Motion animations

---

## Performance Optimizations

- `next/image` with `fill`, `priority`, `sizes` on every image
- Lazy-loaded sections via dynamic imports below the fold
- Server Components for majority of the page
- `poweredByHeader: false` in Next config
- `compress: true` enabled
- `dangerouslyAllowSVG` + proper CSP for placeholder images
- Minimal client component surface — no unnecessary re-renders

---

## Accessibility

- WCAG 2.1 AA compliant structure
- Skip-to-content link at the top
- All interactive elements have visible focus rings (`focus-visible`)
- Mobile drawer has `role="dialog"`, `aria-modal`, `aria-label`
- FAQ accordion uses `aria-expanded`, `aria-controls`, `role="region"`
- All images have descriptive `alt` text
- Form fields have `<label>`, `aria-required`, `aria-describedby` for errors
- Button loading state uses `aria-busy`
- Star rating uses `role="img"` with accessible label
- Body scroll locked when mobile menu is open

---

## SEO

- Next.js Metadata API: title template, description, keywords, OG, Twitter Cards, canonical
- JSON-LD Organization schema injected in `<head>`
- `/sitemap.xml` auto-generated via `app/sitemap.ts`
- `/robots.txt` auto-generated via `app/robots.ts`
- Semantic HTML: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<blockquote>`
- Proper heading hierarchy (h1 → h2 → h3)
- `lang="en"` on `<html>`

---

## AI Usage

GitHub Copilot was used for boilerplate autocompletion on repetitive type definitions and import statements. All architecture decisions, component design, and implementation logic were written manually.

---

## Swapping the Lead Store to a Real Database

Edit `services/leads.ts` only. The API route and form do not change.

**Prisma/PostgreSQL example:**
```ts
import { prisma } from "@/lib/prisma";

export async function createLead(data: LeadFormData): Promise<Lead> {
  return prisma.lead.create({ data });
}
```

---

## Future Improvements

- [ ] Add authentication for `GET /api/leads` (admin-only)
- [ ] Swap placeholder images for real photography
- [ ] Add Google Analytics / PostHog event tracking
- [ ] Implement email notification on new lead (Resend / SendGrid)
- [ ] Add internationalization (next-intl)
- [ ] Add E2E tests (Playwright)
- [ ] Dark/light mode toggle
- [ ] Blog section with MDX
