# Laraib Zia — Developer Portfolio

A personal web development portfolio showcasing my full-stack projects, technical skills, education, and professional interests.

The website features a responsive editorial design with a Royal Plum and Lavender color palette, accessible navigation, and a maintainable component-based architecture.

## Features

- Responsive layout for desktop, tablet, and mobile devices
- Featured full-stack development projects
- Project descriptions, technologies, and repository links
- Technical skills and educational background
- Smooth animations with reduced-motion support
- Centralized content management
- Accessible navigation and semantic HTML

## Featured Projects

- **Sahulat** — Full-stack service booking platform
- **Saylani Hub** — Student support and management platform
- **DummyJSON Clone** — REST API and developer documentation platform

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- GSAP
- Lucide React
- Vercel

## Project Structure

```text
laraib-portfolio/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── sections/
│   ├── styles/
│   └── utils/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Getting Started

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Quality Checks

Run TypeScript checks:

```bash
npm run lint
```

Run unit tests:

```bash
npx tsx --test src/utils/portfolioHelpers.test.ts
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Content Management

Portfolio content is managed in `src/data/portfolio.ts`.

This file contains personal information, featured projects, technical skills, education, and contact links.

Project entries and contact information can be updated without modifying the layout components. Optional links are displayed only when available.

## Deployment

The application is configured for static deployment on Vercel.

- Framework Preset: Vite
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`

## Author

**Laraib Zia**

Full-Stack Web Developer | University Student

Open to internships, junior developer opportunities, and professional collaborations.