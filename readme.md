# Kinetic Global IT Solutions - Static React Website

## Project Goal
Build a **clean, simplistic, professional static single-page React website** (SPA with sections) for Kinetic Global IT Solutions. The site pitches Tyler Technologies' government software solutions to Ethiopian federal/regional agencies, emphasizing Ethiopian-origin US engineers, security (FedRAMP, PKI), and local adaptation.

Target vibe: Trustworthy, modern, secure, minimalistic — like a government-facing landing page. No backend, no forms (use mailto: for contact). Fast-loading, mobile-responsive, accessible.

Use **Vite + React + Tailwind CSS** for rapid development.

## Tech Stack (Mandatory)
- Vite (latest) as build tool
- React 18+
- React Router? Optional — prefer smooth-scroll sections in one page for simplicity
- Tailwind CSS (for clean, utility-first styling)
- No heavy state management (use React hooks if needed)
- Deploy-ready (Vite build outputs static files for Vercel/Netlify)

## Color Scheme
- Primary gradient: Orange-to-purple (from PDF footer): #FF6B00 → #4A00E0 (or similar warm-to-cool)
- Accent: Ethiopian flag colors for subtle patriotism
  - Green: #078930
  - Yellow: #FCDD09
  - Red: #DA121A
- Neutral: Dark gray (#333), light gray (#f8f8f8), white
- Text: Dark on light, high contrast
- Footer/sections: Use gradient background like PDF (orange → purple)

## Branding & Assets
- Company name: Kinetic Global IT Solutions
- Contact: Girma Tadesse | +1 301 312 1361 | info@sobusinessgroup.com
- Website mention: www.kineticgloballtsolutions.com (link if live)
- Logos (place in /public or /src/assets):
  - Ethiopian elements (flag or subtle emblem)
  - Tyler Technologies logo (download official from tylertech.com or use placeholder SVG)
  - Place logos in footer and hero
- Images: Use professional stock (office meetings, Ethiopian contexts, tech dashboards). Suggested:
  - Hero background: Abstract network/tech nodes (dark with overlay text)
  - Section images: Diverse professionals, city views (Addis Ababa), data viz, etc.
  - Reuse from your slides/PDF where possible

## Site Structure (Single-Page with Scroll Sections)
Use <section id="..."> for anchor links in nav.

1. **Hero / Header**
   - Full-width background image (tech nodes + overlay)
   - Headline (large, centered): REVOLUTIONIZING FEDERAL & REGIONAL AGENCIES THROUGH INNOVATIVE TECHNOLOGY
   - Sub: Ethiopian-origin US engineers partnering with Tyler Technologies
   - Logos: Ethiopian + Tyler
   - CTA button: "Download Proposal PDF" (link to hosted PDF) + "Contact Us"

2. **Navigation** (sticky top bar)
   - Links: Home, Introduction, Services, Contact
   - Simple, clean, white/black with hover accent color

3. **Introduction**
   - Two-column or stacked
   - Left: Team bio — Ethiopian-origin engineers, US gov IT/fintech/crypto expertise, clients (DHS, DOJ, DOI, DOT, Treasury/IRS, states, FINRA), entrepreneurship/community
   - Right: Tyler stats — 97% US agencies, FedRAMP/NIST, low-code, secure/flexible/affordable/customizable/support
   - Bullets from PDF slides

4. **Agenda / Services** (Main content — use accordion, cards, or simple sections with h2)
   - List all from agenda:
     - Government Digital Services (97%, 20+ agencies, citizen experience, etc.)
     - Configurable Case Management (data-first, low-code, workflows, quick PoC)
     - Inter/Intra Agency Integrations (secure sharing)
     - Investigations, Audit & Counsel (tracking evidence, used for audits/backgrounds/IG)
     - ERP Solutions (financials + HR/assets, break silos)
     - Regulatory Services (licensing/enforcement)
     - Parks & Recreation (reservations, cloud mgmt)
     - Civic Services (planning/permitting, asset requests)
     - Data & Insights (dashboards, Ethiopia city pop examples)
     - Hosting & Data Sovereignty (Ethio telecom cloud, AES-256, FedRAMP options)
     - Cryptography & PKI Integration (Ethiopia national PKI rootca.gov.et, phases, digital trust)
   - Each: Title, short description (copy from PDF/slides), bullets, optional image

5. **Contact / Footer**
   - Contact details
   - Mailto: link
   - Logos
   - Copyright © Kinetic Global IT Solutions

## Design Guidelines
- Minimalist: Lots of whitespace, large headings, bullet lists
- Responsive: Tailwind mobile-first
- Accessibility: Semantic HTML, alt text, ARIA if needed, good contrast
- Performance: Optimize images, lazy load if many
- Fonts: Sans-serif (Inter or system-ui)
- Animations: Subtle fade-ins (optional, framer-motion if easy)

