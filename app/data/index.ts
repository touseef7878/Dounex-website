// ─── Services ─────────────────────────────────────────────────────────────
export const services = [
  {
    id: '001',
    title: 'ML Engineering',
    description:
      'End-to-end machine learning pipelines — from data ingestion and feature engineering to model training, evaluation, and production deployment.',
    icon: 'Brain',
    tags: ['PyTorch', 'scikit-learn', 'MLflow', 'FastAPI'],
  },
  {
    id: '002',
    title: 'Full-Stack Development',
    description:
      'Modern web applications built with React, Next.js, and Supabase. We handle the entire stack — database schema to responsive UI.',
    icon: 'Layers',
    tags: ['Next.js', 'React', 'Supabase', 'TypeScript'],
  },
  {
    id: '003',
    title: 'UI/UX Design',
    description:
      'Interfaces that are precise, functional, and enjoyable. We design systems — not just screens — with attention to every interaction state.',
    icon: 'Pen',
    tags: ['Figma', 'Design Systems', 'Prototyping', 'Accessibility'],
  },
  {
    id: '004',
    title: 'FYP Guidance & Building',
    description:
      'Final Year Project support from topic selection to full implementation. We\'ve shipped real FYPs — we know what passes and what actually works.',
    icon: 'GraduationCap',
    tags: ['Research', 'Architecture', 'Implementation', 'Documentation'],
  },
  {
    id: '005',
    title: 'Teaching & Courses',
    description:
      'Structured courses in web development, machine learning, and AI — taught by engineers who build these systems professionally.',
    icon: 'BookOpen',
    tags: ['Web Dev', 'Machine Learning', 'AI Fundamentals', 'CS Core'],
  },
  {
    id: '006',
    title: 'Tech Consultation',
    description:
      'Architecture reviews, tech stack selection, and engineering strategy. Get a second opinion from a team that has shipped production systems.',
    icon: 'MessageSquare',
    tags: ['Architecture', 'Code Review', 'Strategy', 'Scaling'],
  },
] as const;

// ─── Projects ─────────────────────────────────────────────────────────────
export const projects = [
  {
    id: 'p001',
    name: 'OceanScan AI',
    tagline: 'Marine plastic detection & ocean pollution forecasting platform.',
    description:
      'Built as a full-stack FYP for HITEC University Taxila. Combines computer vision, time-series forecasting, authenticated user workflows, admin operations, and report generation — all backed by Supabase.',
    image: '/oceanscan.png',
    tags: ['Computer Vision', 'Next.js', 'Supabase', 'ML Forecasting'],
    github: 'https://github.com/touseef7878/oceanguard-ai',
    live: null,
  },
  {
    id: 'p002',
    name: 'GHS Khanpur',
    tagline: 'Staff attendance portal for Govt High School Khanpur, KPK.',
    description:
      'A modern teacher attendance management system with live dashboards, weekly trend charts, teacher registry, daily attendance marking, CSV export, and a Supabase-backed admin panel.',
    image: '/ghs-khanpur.png',
    tags: ['React', 'Vite', 'Supabase', 'Dashboard'],
    github: 'https://github.com/touseef7878/GHS-Attendance-Portal-For-Admin',
    live: 'https://ghs-khanpur.vercel.app/',
  },
  {
    id: 'p003',
    name: 'Bilal Clothes',
    tagline: 'Production-grade e-commerce for a Pakistani clothing brand.',
    description:
      'Mobile-first e-commerce on Next.js App Router + Supabase. Supports COD, bank transfer, WhatsApp ordering, a full admin panel, and role-based access for owner/operator/staff.',
    image: '/bilal-clothes.png',
    tags: ['Next.js', 'Supabase', 'E-Commerce', 'Role-Based Auth'],
    github: null,
    live: 'https://bilalclothes.vercel.app/',
  },
  {
    id: 'p004',
    name: 'HITEC Library',
    tagline: 'Full-stack university library portal with online book reading.',
    description:
      'React + TypeScript + Supabase. Supports admin management, student self-service, online reading via Project Gutenberg, and real book covers via Open Library API.',
    image: '/hitec-library.png',
    tags: ['React', 'TypeScript', 'Supabase', 'Open Library'],
    github: 'https://github.com/touseef7878/HITEC-Library',
    live: 'https://hitec-library.vercel.app/',
  },
] as const;

// ─── Team ─────────────────────────────────────────────────────────────────
export const team = [
  {
    name: 'Touseef Ur Rehman',
    role: 'ML Engineer & Full-Stack',
    bio: 'Builds end-to-end ML pipelines and production web systems. Specialises in turning research into deployed, working software.',
    certs: ['PyTorch', 'Next.js', 'Supabase'],
    avatar: '/Passport-Style Portrait on White Background.png',
    portfolio: 'https://touseef.eu.cc',
  },
  {
    name: 'Abdur Rehman',
    role: 'AI & System Engineer',
    bio: 'Builds AI-powered applications and modern web solutions, combining machine learning, data-driven development, and scalable system design.',
    certs: ['Next.js', 'React', 'Node.js'],
    avatar: '/abdurrehman.png',
    portfolio: 'https://abdurrehman-portfolio-b73f2b.netlify.app/',
  },
] as const;

// ─── Nav Tabs ─────────────────────────────────────────────────────────────
export const navTabs = [
  { id: 'services',  label: 'Services'  },
  { id: 'projects',  label: 'Projects'  },
  { id: 'team',      label: 'Team'      },
  { id: 'fyp',       label: 'FYP'       },
  { id: 'contact',   label: 'Contact'   },
] as const;
