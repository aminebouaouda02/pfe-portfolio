# Amine Bouaouda — Portfolio

Personal portfolio of **Amine Bouaouda**, final-year Master's student in Big Data & IoT at ENSAM Casablanca, focused on Data Science, Data Engineering & AI.

**PFE Data/IA Feb 2027, Casablanca** — open to a 6-month PFE internship in Data & AI from February 2027.

Live at **[aminebouaouda.me](https://www.aminebouaouda.me)** — bilingual (EN/FR). The four flagship projects come first, each with its problem, live demo, GitHub, stack and measured result:

1. **Legal RAG Assistant** — Moroccan Labor Code, 578 articles, mandatory citations.
2. **Text-to-SQL AI Agent** — SELECT-only, read-only execution, 24/25 evaluation, 46 tests.
3. **VLM Balance-Sheet Extraction** — 80 line items, totals reconciled to 0.00 DH on the evaluated sample.
4. **PFE Radar** — 1,325 internship offers indexed, automated collection on Microsoft Azure.

The remaining projects (TalentScope Maroc, Groq Chatbot, SellSight, LABR, Shop Analytics, PFE Internship Manager, HR Mobile App) are kept in an archive section below the flagship four.

Languages: Arabic (native) · French (fluent) · English: B2 (EnglishScore) / EF SET B1, Reading C2.

## Stack

- Next.js (App Router, static export) + TypeScript
- Plain CSS with a dark glassmorphism theme (no CSS framework)
- Deployed on Vercel
- Invisible Vercel Analytics only — no visitor counter or badge is shown on the site

## Install and run locally

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/aminebouaouda02/pfe-portfolio.git
cd pfe-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build, lint and preview the production export

```bash
npm run lint
npm run build
npx serve out
```

`npm run build` produces a static export in `out/`. Serve that folder (for example with `npx serve out`) to preview exactly what is deployed; `npm run start` is not needed for the static export.

## Architecture

```text
app/
  layout.tsx        Root layout, metadata, invisible Vercel Analytics
  page.tsx          Page composition (Hero, Projects, Skills, Certifications, Timeline, Contact)
  globals.css       Theme, glassmorphism, buttons, badges
components/
  Hero.tsx          PFE Feb 2027 Casablanca headline, CV + contact buttons, profile card, stats
  Projects.tsx      Top-4 flagship order (Legal RAG, Text-to-SQL, VLM, PFE Radar), archive below,
                    problem / measured result / stack / demo / GitHub per flagship card
  ProjectModal.tsx  Case-study detail view
  Skills.tsx, Certifications.tsx, Timeline.tsx, Contact.tsx, Navbar.tsx, Footer.tsx
context/
  LanguageContext.tsx   EN/FR language state
data/
  portfolioData.ts      All content in both languages: bio, projects, skills,
                        certifications, timeline and UI strings
public/
  projects/             Project screenshots / illustrations (existing assets only)
  cv-amine-bouaouda.pdf Downloadable CV linked from the hero
  avatar.jpg            Profile photo
```

Content flow: `data/portfolioData.ts` is the single source of truth → `LanguageContext` selects EN or FR → components render it. `Projects.tsx` enforces the flagship order by project id, so the top four stay first even if the data array order changes; every other project falls into the archive section.

## Updating content

Edit [`data/portfolioData.ts`](./data/portfolioData.ts) (both `en` and `fr`), put screenshots in `public/projects/`, and replace `public/cv-amine-bouaouda.pdf` when the CV changes. Then run `npm run lint && npm run build`.

## Limitations

- Static export: no server-side code, no database, no authenticated area. The contact section links out (email / LinkedIn / GitHub) rather than storing messages.
- Live demo links point to separately deployed project services (Oracle/Azure VMs). If a VM or a free-tier model provider is down or rate-limited, that demo can be temporarily unavailable even though this site is up; the GitHub links remain the fallback proof.
- Project metrics are reported exactly as measured in each project (evaluation-set sizes are stated); they are not production-scale guarantees.
- English level is stated as tested: B2 (EnglishScore) / EF SET B1 with Reading C2 — two different tests, shown together so neither number is overstated.
- Analytics are invisible measurement in the private Vercel dashboard only; nothing visitor-facing is rendered.

## Contact

- Email: aminebouaouda4@gmail.com
- LinkedIn: [linkedin.com/in/amine-bouaouda](https://www.linkedin.com/in/amine-bouaouda)
- GitHub: [github.com/aminebouaouda02](https://github.com/aminebouaouda02)
