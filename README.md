# Ahan Vishwakarma — Artificial Intelligence Portfolio

Personal developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Customizing Content

All editable portfolio data is centralized in [`src/data/portfolioData.js`](src/data/portfolioData.js):

- **Profile Photo**: Save your headshot in `public/images/` and update `personal.profileImage` (and set `isProfilePlaceholder: false`).
- **Resume PDF**: Save your PDF in `public/resume/` and set `personal.resumeUrl` (for example `'/resume/Ahan_Vishwakarma_Resume.pdf'`).
- **Skills**: Add or edit skills inside `skills` without unconfirmed proficiency claims.
- **Projects**: Replace the placeholder entries in `projects` with your AI/ML repositories, live demo links, and screenshots.
- **Certifications & Achievements**: Add entries to `certifications` across AI/ML, Python, online courses, achievements, and hackathons/workshops.
- **Social Profiles & Email**: Update `socials` with your LinkedIn, GitHub, and Email links.
