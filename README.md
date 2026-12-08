# Riya Yadav — Developer Portfolio

Personal portfolio website built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- **Dark & Light Theme**: Deep navy/black default theme with electric blue & violet accents and persistent light/dark mode toggle.
- **Sticky Navigation**: Active section highlighting, Resume preview/download modal, and responsive mobile drawer.
- **Sections Included**:
  - Hero with animated role switcher, developer profile card, and floating code snippet
  - About Me & NIT Arunachal Pradesh highlight cards
  - Filterable Technical Skills dashboard (Languages, Frontend, Backend, Tools, Core CS Concepts)
  - Project Showcase with lazy-loaded previews and quick-preview modal (`Amazon Clone`, `Spotify Clone`, `Portfolio Website`)
  - Experience & Leadership timeline (`Coding Pundit – Frontend Team Leadership`, `Generative AI and Agentic AI Internship`)
  - Achievements cards
  - Coding Profiles (live GitHub API fetch with graceful fallback + editable LeetCode placeholder)
  - Education timeline (NIT Arunachal Pradesh, B.Tech CSE 2024–2028, editable CGPA)
  - Validated Contact Form (supports Formspree/Web3Forms endpoint or pre-filled `mailto:` + copyable fallback)
  - Footer with Back-to-Top button

## Getting Started

```bash
npm install
npm run dev
```

## Customization

All personal details, editable placeholders, project links, resume URL, and contact form endpoint live in a single file:

- [`src/data/portfolioData.ts`](src/data/portfolioData.ts)

### Enabling Direct PDF Resume Download
1. Place your PDF file in `public/resume.pdf`.
2. Update `resumeUrl: '/resume.pdf'` in `src/data/portfolioData.ts`.

### Enabling Direct Form Submission
1. Create a form endpoint on Formspree or Web3Forms.
2. Set `contactFormEndpoint: 'https://formspree.io/f/your-id'` in `src/data/portfolioData.ts`.

## Production Build & Deployment

```bash
npm run lint
npm run build
```

Deploy the generated `dist/` directory to **Vercel**, **Netlify**, or **GitHub Pages**.
