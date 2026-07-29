# Duonex Software Solutions — Website

Marketing and portfolio website for **Duonex**, a 2-person software studio specialising in ML engineering, full-stack development, UI/UX design, FYP guidance, and tech consultation.

**Live Website:** [http://dounex.site.je/](http://dounex.site.je/)  
**Tech Stack:** Next.js 16 (App Router) · Tailwind CSS v4 · Framer Motion · UI UX Pro Max Design Tokens

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the development site.

---

## Project Structure

```
app/
  components/
    TabNav.tsx      # Floating glassmorphism navbar with scroll-aware active state & circular logo
    Hero.tsx        # High-impact hero section with primary CTAs
    Services.tsx    # Interactive service grid with WhatsApp integration
    Projects.tsx    # 4-project showcase grid with live demo & GitHub links
    Team.tsx        # 2-member team cards (Touseef Ur Rehman & Taha Farooq)
    FYP.tsx         # Final Year Project guidance & mentorship section
    Contact.tsx     # Direct contact form + WhatsApp & email links
    Footer.tsx      # Minimal footer with circular brand logo
  data/
    index.ts        # All site content: services, projects, team, nav tabs
  globals.css       # Base styles & global variables
  theme.css         # UI UX Pro Max semantic color tokens (light mode first)
  layout.tsx        # Root layout + site metadata
  page.tsx          # Single-page assembly
public/
  logo.png          # Duonex circular brand logo
  touseef.jpg       # Touseef Ur Rehman profile photo
  taha.png          # Taha Farooq profile photo
  home.png          # Hero background image
  oceanscan.png     # Project screenshot
  ghs-khanpur.png   # Project screenshot
  bilal-clothes.png # Project screenshot
  hitec-library.png # Project screenshot
```

---

## Deployment Options

### Option A: Static Hosting (InfinityFree, GitHub Pages, Netlify)
1. Run static build:
   ```bash
   npm run build
   ```
2. Next.js generates an **`out/`** directory containing static HTML, CSS, JS, and image assets.
3. For **InfinityFree**: Upload the contents of the local `out/` directory into your InfinityFree account's **`htdocs/`** folder via FTP (FileZilla) or Control Panel File Manager.

### Option B: Vercel
1. Push this workspace to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New Project**.
3. Import the repository and click **Deploy**.

---

## Content Management

- **Projects**: Edit `app/data/index.ts` — add entries to the `projects` array and place project screenshots in `public/`.
- **Team**: Edit `app/data/index.ts` — update the `team` array (`name`, `role`, `bio`, `certs`, `avatar`).

---

## Contact & Enquiries

- **Email:** touseefurrehman5554@gmail.com
- **WhatsApp:** +92 347 6992071
