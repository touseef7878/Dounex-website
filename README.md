# DoIT Software Solutions — Website

Marketing and portfolio site for **DoIT**, a 4-person software studio specialising in ML engineering, full-stack development, UI/UX design, FYP guidance, and tech teaching.

**Live stack:** Next.js 16 (App Router) · Tailwind CSS v4 · Framer Motion · Vercel

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
app/
  components/
    TabNav.tsx      # Sticky glassmorphism navbar with scroll-aware active state
    Hero.tsx        # Full-bleed cinematic hero with stats bar
    Services.tsx    # 6-card glass service grid
    Projects.tsx    # 4-project showcase grid with live/GitHub links
    Team.tsx        # 4-member team cards
    FYP.tsx         # FYP guidance & mentorship section
    Contact.tsx     # Contact form (opens WhatsApp) + direct links
    Footer.tsx      # Simple dark footer
  data/
    index.ts        # All content: services, projects, team, nav tabs
  globals.css       # Design tokens, fonts, base styles
  layout.tsx        # Root layout + metadata
  page.tsx          # Single-page assembly
public/
  logo.jpeg         # DoIT logo
  hero-bg.avif      # Hero background image
  oceanscan.png     # Project screenshot
  ghs-khanpur.png   # Project screenshot
  bilal-clothes.png # Project screenshot
  hitec-library.png # Project screenshot
```

---

## Deployment (Vercel)

This site is ready to deploy as-is — no backend or environment variables needed for the frontend.

**Steps:**

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import the repository
4. Framework preset: **Next.js** (auto-detected)
5. Click **Deploy** — done

No `.env` variables required for the current version. Contact form opens WhatsApp directly.

---

## Adding More Projects

Edit `app/data/index.ts` — add an entry to the `projects` array and drop the screenshot in `public/`.

---

## Replacing Team Photos

Currently using initials avatars. When photos are ready:

1. Add images to `public/` (e.g. `touseef.jpg`)
2. In `app/data/index.ts` set `avatar: '/touseef.jpg'` for the team member
3. In `app/components/Team.tsx` replace the initials `<div>` with `<Image src={m.avatar} .../>`

---

## Contact

- Email: touseefurrehman5554@gmail.com
- WhatsApp: +92 347 6992071
