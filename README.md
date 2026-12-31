# Futuristic Cinematic Developer Portfolio
portfolio link : https://my-portfolio-smart-242b.vercel.app/
A high-contrast dark crimson & obsidian portfolio built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **GSAP ScrollTrigger**.

## Customization

Edit a single file to personalize the entire site:

- `src/data/portfolio.ts` — Name, hero roles, bio, stats, projects, skills, arsenal tools, direct email, social links, and copyright text.
- Replace images in `public/images/` (`hero-portrait.jpg`, `about-portrait.jpg`, `project-splitsmart.jpg`) with your own portraits and screenshots.
- Add real `image`, `liveUrl`, and `githubUrl` fields to projects in `src/data/portfolio.ts`.

## Contact Form Configuration

Copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT` to your Formspree / Resend / API endpoint URL to enable live form submissions. When omitted, the form opens a prefilled `mailto:` message as an honest fallback.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Vercel Deploy

```bash
npm run build
```

Ready to deploy directly to Vercel (`vercel.json` included).
