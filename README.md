# BRINVO. — Digital Studio

**Build. Innovate. Evolve.**  
**Turning Ideas Into Impact.**

Single-page agency website for **BRINVO. — Digital Studio**, built with Next.js (App Router), TypeScript, Tailwind CSS, React, and `lucide-react`.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + CSS design tokens (`src/app/globals.css` & `tailwind.config.ts`)
- **Fonts:** `Plus Jakarta Sans`, `Instrument Sans`, and `Spline Sans Mono` via `next/font/google`
- **Icons:** `lucide-react`

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `src/app/` — Root layout, global styles/tokens, and single-page entry (`page.tsx`)
- `src/components/layout/` — Sticky `Header`, `MobileMenu`, and `Footer`
- `src/components/sections/` — Page sections (`HomeSection`, `MarqueeSection`, `ServicesSection`, `ProjectsSection`, `DisciplinesSection`, `ApproachSection`, `StudioSection`, `JournalSection`, `ContactSection`)
- `src/components/ui/` — Reusable UI primitives (`Button`, `Container`, `Eyebrow`, `ProjectCard`, `SectionHeading`, `ServiceItem`)
- `src/components/icons/` — Icon registry wrapping `lucide-react`
- `src/data/` — Navigation, services, projects, process steps, and journal content
- `src/lib/` — Brand/contact constants and utility helpers
