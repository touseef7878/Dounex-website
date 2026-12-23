# Duonex Software Solutions — Website

Marketing and portfolio website for **Duonex**, a 2-person software studio specialising in ML engineering, full-stack development, UI/UX design, FYP guidance, and tech consultation.

**Tech Stack:** Next.js 16 · Tailwind CSS v4 · Framer Motion · TypeScript

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
app/
  components/
    TabNav.tsx      # Dark glass floating navbar — scroll-aware active state, mobile drawer
    Hero.tsx        # Full-screen hero with background image, teal accent CTAs
    Services.tsx    # Numbered timeline layout — alternating image/content rows
    Projects.tsx    # 4-project card grid with live demo & GitHub links
    Team.tsx        # 2-member team cards (Touseef Ur Rehman & Abdur Rehman)
    FYP.tsx         # FYP guidance — snake-flow diagram + domain list + CTA card
    Contact.tsx     # Email copy card, info chips, WhatsApp/email CTA card
    Footer.tsx      # Minimal footer with logo and copyright
    ThemeProvider.tsx  # Theme context (currently dark-only)
    ThemeToggle.tsx    # Theme toggle button
  data/
    index.ts        # All site content: services, projects, team, navTabs
  globals.css       # Base styles, reset, animations
  theme.css         # CSS custom properties — dark navy + glowing teal scheme
  layout.tsx        # Root layout, metadata, favicon, Google Fonts
  page.tsx          # Single-page assembly
public/
  logo.jpeg                                    # Duonex brand logo (navbar + favicon)
  home.png                                     # Hero section background image
  Passport-Style Portrait on White Background.png  # Touseef Ur Rehman photo
  abdurrehman.png                              # Abdur Rehman photo
  ml.jpg                                       # Services — ML Engineering
  full stack dev.jpg                           # Services — Full-Stack Development
  uiux.jpg                                     # Services — UI/UX Design
  fyp.jpg                                      # Services — FYP Guidance
  teach and courses.jpg                        # Services — Teaching & Courses
  consultation.jpg                             # Services — Tech Consultation
  oceanscan.png                                # Project — OceanScan AI
  ghs-khanpur.png                              # Project — GHS Khanpur
  bilal-clothes.png                            # Project — Bilal Clothes
  hitec-library.png                            # Project — HITEC Library
```

---

## Color Scheme

The entire site uses a single dark palette:

| Token | Value | Role |
|---|---|---|
| Background | `#040d18` | All sections, body |
| Accent | `#00ffb4` | Badges, CTAs, borders, glows |
| Accent hover | `#00e6a0` | Button hover |
| White text | `#ffffff` | Headings |
| Muted text | `rgba(255,255,255,0.45–0.65)` | Body copy |
| Glass cards | `rgba(255,255,255,0.03–0.05)` | Card surfaces |

All CSS variables are defined in `app/theme.css`.

---

## Sections

| Section | File | Description |
|---|---|---|
| Navbar | `TabNav.tsx` | Fixed top bar, scroll-active links, mobile drawer |
| Hero | `Hero.tsx` | Full-height landing with background image |
| Services | `Services.tsx` | Numbered timeline, 6 services, alternating layout |
| Projects | `Projects.tsx` | 2-column card grid, 4 live projects |
| Team | `Team.tsx` | 2-column cards (desktop), marquee scroll (mobile) |
| FYP | `FYP.tsx` | 6-step snake diagram, domain tags, WhatsApp CTA |
| Contact | `Contact.tsx` | Email card, location/hours chips, WhatsApp button |
| Footer | `Footer.tsx` | Logo + tagline + copyright |

---

## Content Management

All site content lives in **`app/data/index.ts`**. No other files need changing for content updates.

### Add a project
```ts
// app/data/index.ts → projects array
{
  id: 'p005',
  name: 'Your Project',
  tagline: 'One-line description.',
  description: 'Full description shown on the card.',
  image: '/your-screenshot.png',   // place image in public/
  tags: ['Next.js', 'Supabase'],
  github: 'https://github.com/...',
  live: 'https://yourproject.vercel.app/',
},
```

### Update team members
```ts
// app/data/index.ts → team array
{
  name: 'Full Name',
  role: 'Role Title',
  bio: 'Short bio shown on the card.',
  certs: ['Tech1', 'Tech2', 'Tech3'],
  avatar: '/photo.png',   // place image in public/
},
```

### Update services
```ts
// app/data/index.ts → services array
// Icons available: Brain, Layers, Pen, GraduationCap, BookOpen, MessageSquare
// Service images: place in public/ and add to serviceImages map in Services.tsx
```

---

## Deployment

### Vercel (recommended)
1. Push to GitHub.
2. Import the repo at [vercel.com](https://vercel.com) → **Add New Project** → **Deploy**.
3. Vercel auto-detects Next.js and deploys with zero config.

### Static export (Netlify, GitHub Pages, shared hosting)
```bash
npm run build
```
This produces an **`out/`** directory (configured in `next.config.ts` via `output: 'export'`).

- **Netlify:** Drag and drop the `out/` folder at [app.netlify.com/drop](https://app.netlify.com/drop).
- **GitHub Pages:** Push `out/` contents to the `gh-pages` branch.
- **Shared hosting (InfinityFree etc.):** Upload `out/` contents into `htdocs/` via FTP.

> **Note:** `next/image` optimisation is disabled (`unoptimized: true`) for static export compatibility.

---

## Contact

- **Email:** touseefurrehman5554@gmail.com
- **WhatsApp:** +92 347 6992071
