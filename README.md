# Pavan Boga — Freelance Web Developer & AI Builder Portfolio

A fast, mobile-first freelance portfolio for **Pavan Boga (Parshuram Boga)** — a final-year B.Tech AI & Data Science student at N. K. Orchid College (graduating 2027), based in India, working with clients worldwide.

Built to showcase real local-business websites, live demo builds, transparent USD packages for international clients (India pricing on request), AI/software projects, and an email-based project enquiry builder (`pavanboga07@gmail.com`).

## Live & Featured Projects

### Web Projects
1. **Vasundhara Makeover** *(Live client project)* — https://vasundharamakeover.live/
2. **Solis Dental Studio** *(Demo)* — https://clinic-site-one.vercel.app · [GitHub](https://github.com/Pavanboga07/clinic-site)
3. **Noma Carry Co.** *(Demo)* — https://e-commerce-site-pavanboga07s-projects.vercel.app · [GitHub](https://github.com/Pavanboga07/e-commerce-site)
4. **RelayOps AI** *(Demo)* — https://saas-ai-site-pavanboga07s-projects.vercel.app · [GitHub](https://github.com/Pavanboga07/saas-ai-site)

### AI & Software Projects
- **AI Nexus** — Multi-agent LLM orchestration system with RAG/retrieval pipelines (`Python`, `FastAPI`, `PostgreSQL/pgvector`, `Redis`, `Docker`).
- **SentinelX** — 1st Place, Hack to Future 3.0 National Hackathon (2026). Verification-first AI safety/guardrail project.
- **TrackSense** — AI project built over ~6 months using local models (`Ollama`) for cost-effective inference.

GitHub: https://github.com/Pavanboga07  
LinkedIn: https://www.linkedin.com/in/parshuramboga07  
Email: pavanboga07@gmail.com

## Tech Stack

- React 18 & TypeScript
- Vite
- Three.js (lazy-loaded procedural 3D studio avatar & custom CanvasTextures — zero external `.glb` assets)
- CSS (custom design system, deep obsidian + emerald + antique gold palette)
- GSAP + `ScrollTrigger` (standard free package, respects `prefers-reduced-motion`)
- `react-icons`

> **Performance & Asset Note:** The geometric `PB` logo is a crisp inline SVG mark, the 3D hero studio avatar is built procedurally in code and lazy-loaded (with WebGL/reduced-motion fallbacks), and all browser-frame project previews are CSS/SVG mockups so the site loads quickly on mid-range Android phones and mobile data.

## Local Development

```bash
npm install
npm run dev
```

## Lint, Typecheck & Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Deployment (Vercel)

This project is a standard Vite static app and deploys cleanly to Vercel:

```bash
# Option 1: Vercel CLI
npm i -g vercel
vercel
vercel --prod

# Option 2: Connect the GitHub repository in the Vercel dashboard
# Framework Preset: Vite
# Build Command: npm run build
# Output Directory: dist
```

## License & Template Attribution

- Original starting repository: [MoncyDev/Portfolio-Website](https://github.com/MoncyDev/Portfolio-Website) by **Moncy Yohannan** (licensed under the Personal Portfolio License (PPL) v1.0 — see `LICENSE`).
- All proprietary 3D models, avatars, textures, template images, author content, and `gsap-trial` Club trial plugins from the original repository have been **removed** and replaced with an original layout, design system, CSS/SVG visuals, standard free GSAP, and Pavan Boga's own content and projects.
- Before publishing commercially, please review `LICENSE` (PPL v1.0) in this repository or confirm licensing directly with the original repository author if required.
