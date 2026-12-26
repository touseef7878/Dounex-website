'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Brain, Layers, Pen, GraduationCap, BookOpen, MessageSquare } from 'lucide-react';
import { services } from '@/app/data';

const iconMap = { Brain, Layers, Pen, GraduationCap, BookOpen, MessageSquare };

const serviceImages: Record<string, string> = {
  '001': '/ml.jpg',
  '002': '/full stack dev.jpg',
  '003': '/uiux.jpg',
  '004': '/fyp.jpg',
  '005': '/teach and courses.jpg',
  '006': '/consultation.jpg',
};

const details: Record<string, { bullets: string[]; cta: string }> = {
  '001': {
    bullets: [
      'Custom data ingestion & preprocessing pipelines',
      'Model training, hyperparameter tuning & evaluation',
      'MLflow experiment tracking & model registry',
      'FastAPI / REST deployment with monitoring',
    ],
    cta: 'Start ML Project',
  },
  '002': {
    bullets: [
      'Next.js App Router with TypeScript',
      'Supabase (Postgres + Auth + Storage + Realtime)',
      'Responsive, accessible UI from Figma or scratch',
      'CI/CD deploy to Vercel / Railway',
    ],
    cta: 'Start Web Project',
  },
  '003': {
    bullets: [
      'Component libraries & design token systems',
      'Figma prototypes with full interaction states',
      'Accessibility audits (WCAG 2.1 AA)',
      'Handoff-ready specs and dev documentation',
    ],
    cta: 'Start Design Work',
  },
  '004': {
    bullets: [
      'Novel topic selection with novelty validation',
      'Full system architecture & tech stack planning',
      'Production-grade implementation with you',
      'IEEE documentation, defence prep & mock viva',
    ],
    cta: 'Get FYP Help',
  },
  '005': {
    bullets: [
      'Web development: HTML → React → Next.js',
      'Machine learning: fundamentals → deployment',
      'AI: LLMs, computer vision, NLP crash courses',
      'CS core: DSA, databases, system design',
    ],
    cta: 'Enrol in a Course',
  },
  '006': {
    bullets: [
      'Architecture review & technical debt audit',
      'Tech stack selection for your constraints',
      'Scaling strategy & performance optimisation',
      'Engineering team mentorship & code review',
    ],
    cta: 'Book a Consultation',
  },
};

function ServiceItem({ svc, index }: { svc: (typeof services)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.15], [32, 0]);

  const Icon = iconMap[svc.icon as keyof typeof iconMap];
  const d = details[svc.id];
  const img = serviceImages[svc.id];
  const isEven = index % 2 === 1;
  const num = String(index + 1).padStart(2, '0');
  const waMsg = `https://wa.me/923476992071?text=${encodeURIComponent(`Hi Duonex, I'm interested in: ${svc.title}`)}`;

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y }}
      className={`svc-item ${isEven ? 'svc-item--even' : 'svc-item--odd'}`}
    >
      {/* Image panel */}
      <div className="svc-image-panel">
        <div className="svc-image-wrap">
          <Image
            src={img} alt={svc.title} fill
            sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 40vw"
            style={{ objectFit: 'cover', objectPosition: 'center' }}
            className="svc-img"
          />
          <div className="svc-image-overlay" />
          <div className="svc-num-badge">{num}</div>
        </div>
      </div>

      {/* Timeline node */}
      <div className="svc-node-col">
        <div className="svc-node">
          <span className="svc-node-label">{num}</span>
        </div>
      </div>

      {/* Content panel */}
      <div className="svc-content-panel">
        <div className="svc-content-inner">
          <div className="svc-title-row">
            <div className="svc-icon-wrap">
              {Icon && <Icon size={18} strokeWidth={2} />}
            </div>
            <h3 className="svc-title">
              <span className="svc-title-num">{num} //</span> {svc.title}
            </h3>
          </div>

          <p className="svc-desc">{svc.description}</p>

          <div className="svc-bullets">
            {d.bullets.map((b, bi) => (
              <div key={bi} className="svc-bullet">
                <span className="svc-bullet-dot" />
                <span>{b}</span>
              </div>
            ))}
          </div>

          <div className="svc-tags">
            {svc.tags.map(tag => (
              <span key={tag} className="svc-tag">{tag}</span>
            ))}
          </div>

          <a href={waMsg} target="_blank" rel="noopener noreferrer" className="svc-cta">
            {d.cta} →
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="svc-section">
      <div className="svc-bg-grid" aria-hidden="true" />

      <div className="svc-container">
        <div className="svc-header">
          <div className="svc-header-badge">Services</div>
          <h2 className="svc-header-title">What We Offer</h2>
          <p className="svc-header-sub">
            End-to-end software — from production ML systems to FYP guidance.
          </p>
        </div>

        <div className="svc-timeline">
          <div className="svc-spine" aria-hidden="true" />
          {services.map((svc, i) => (
            <ServiceItem key={svc.id} svc={svc} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        /* ── Section ── */
        .svc-section {
          position: relative;
          background: #040d18;
          padding: 0 0 80px;
          overflow: hidden;
        }
        .svc-bg-grid {
          position: absolute; inset: 0;
          background-image: radial-gradient(circle, rgba(0,255,180,0.07) 1px, transparent 1px);
          background-size: 36px 36px;
          pointer-events: none; z-index: 0;
        }
        .svc-container {
          position: relative; z-index: 1;
          max-width: 1180px; margin: 0 auto;
          padding: 0 24px;
        }

        /* ── Header ── */
        .svc-header {
          text-align: center;
          padding: 80px 0 60px;
        }
        .svc-header-badge {
          display: inline-block;
          font-family: var(--font-body); font-size: 11px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: #00ffb4;
          background: rgba(0,255,180,0.08);
          border: 1px solid rgba(0,255,180,0.25);
          border-radius: 100px; padding: 5px 16px; margin-bottom: 20px;
        }
        .svc-header-title {
          font-family: var(--font-display);
          font-size: clamp(32px, 6vw, 64px);
          font-weight: 800; color: #fff;
          letter-spacing: -0.03em; line-height: 1.1;
          margin: 0 0 14px;
        }
        .svc-header-sub {
          font-family: var(--font-body); font-size: 16px;
          color: rgba(255,255,255,0.45);
          max-width: 460px; margin: 0 auto; line-height: 1.65;
        }

        /* ── Timeline ── */
        .svc-timeline {
          position: relative;
          display: flex; flex-direction: column;
        }
        .svc-spine {
          position: absolute; left: 50%; top: 0; bottom: 0;
          width: 1px; transform: translateX(-50%);
          background: linear-gradient(to bottom,
            transparent 0%, rgba(0,255,180,0.3) 8%,
            rgba(0,255,180,0.3) 92%, transparent 100%);
          z-index: 0;
        }

        /* ── Desktop row (≥769px) ── */
        .svc-item {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 60px 1fr;
          align-items: center;
          gap: 0;
          min-height: 320px;
          padding: 28px 0;
        }
        .svc-item--even .svc-image-panel   { order: 3; }
        .svc-item--even .svc-node-col      { order: 2; }
        .svc-item--even .svc-content-panel { order: 1; }

        /* ── Image panel ── */
        .svc-image-panel { padding: 0 20px; }
        .svc-image-wrap {
          position: relative; width: 100%;
          aspect-ratio: 16/10; border-radius: 14px;
          overflow: hidden;
          border: 1px solid rgba(0,255,180,0.12);
          box-shadow: 0 0 40px rgba(0,255,180,0.06);
        }
        .svc-img { transition: transform 500ms ease; }
        .svc-image-wrap:hover .svc-img { transform: scale(1.05); }
        .svc-image-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(4,13,24,0.5) 0%, rgba(4,13,24,0.15) 100%);
          z-index: 1;
        }
        .svc-num-badge {
          position: absolute; top: 12px; left: 12px; z-index: 2;
          font-family: var(--font-display); font-size: 11px; font-weight: 700;
          color: #00ffb4; letter-spacing: 0.1em;
          background: rgba(0,255,180,0.1);
          border: 1px solid rgba(0,255,180,0.2);
          border-radius: 6px; padding: 3px 9px;
        }

        /* ── Node ── */
        .svc-node-col {
          display: flex; align-items: center; justify-content: center;
          position: relative; z-index: 2;
        }
        .svc-node {
          width: 48px; height: 48px; border-radius: 50%;
          background: #040d18; border: 2px solid #00ffb4;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 0 18px rgba(0,255,180,0.35), 0 0 40px rgba(0,255,180,0.1);
          flex-shrink: 0;
        }
        .svc-node-label {
          font-family: var(--font-display); font-size: 12px;
          font-weight: 700; color: #00ffb4; letter-spacing: 0.05em;
        }

        /* ── Content panel ── */
        .svc-content-panel { padding: 0 20px; }
        .svc-content-inner { display: flex; flex-direction: column; gap: 12px; }

        .svc-title-row { display: flex; align-items: center; gap: 12px; }
        .svc-icon-wrap {
          width: 38px; height: 38px; border-radius: 10px;
          background: rgba(0,255,180,0.08);
          border: 1px solid rgba(0,255,180,0.2);
          display: flex; align-items: center; justify-content: center;
          color: #00ffb4; flex-shrink: 0;
        }
        .svc-title {
          font-family: var(--font-display);
          font-size: clamp(17px, 2vw, 23px);
          font-weight: 700; color: #fff; margin: 0;
          line-height: 1.2; letter-spacing: -0.02em;
        }
        .svc-title-num { color: #00ffb4; font-weight: 800; }

        .svc-desc {
          font-family: var(--font-body); font-size: 14px;
          color: rgba(255,255,255,0.5); line-height: 1.7; margin: 0;
        }
        .svc-bullets { display: flex; flex-direction: column; gap: 7px; }
        .svc-bullet {
          display: flex; align-items: flex-start; gap: 10px;
          font-family: var(--font-body); font-size: 13px;
          color: rgba(255,255,255,0.65); line-height: 1.55;
        }
        .svc-bullet-dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: #00ffb4; flex-shrink: 0; margin-top: 5px;
        }
        .svc-tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .svc-tag {
          font-family: var(--font-body); font-size: 11px; font-weight: 500;
          color: rgba(255,255,255,0.7);
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 5px; padding: 3px 10px; letter-spacing: 0.02em;
        }
        .svc-cta {
          display: inline-flex; align-items: center;
          width: fit-content;
          font-family: var(--font-body); font-size: 13px; font-weight: 600;
          color: #040d18; background: #00ffb4;
          border-radius: 7px; padding: 9px 18px;
          text-decoration: none;
          transition: background 150ms, transform 150ms;
          letter-spacing: 0.01em; margin-top: 2px;
        }
        .svc-cta:hover { background: #00e6a0; transform: translateY(-1px); }

        /* ── Tablet (769–1024px) ── */
        @media (min-width: 769px) and (max-width: 1024px) {
          .svc-item { grid-template-columns: 1fr 52px 1fr; padding: 22px 0; min-height: 280px; }
          .svc-image-panel, .svc-content-panel { padding: 0 14px; }
        }

        /* ── Mobile (≤768px) ── */
        @media (max-width: 768px) {
          .svc-section { padding-bottom: 48px; }
          .svc-container { padding: 0 16px; }
          .svc-header { padding: 56px 0 36px; }
          .svc-header-sub { font-size: 15px; }

          /* Hide center spine on mobile */
          .svc-spine { display: none; }

          /* Each item stacks: image on top, content below */
          .svc-item {
            display: flex !important;
            flex-direction: column;
            gap: 0;
            min-height: unset;
            padding: 0 0 32px;
            border-bottom: 1px solid rgba(0,255,180,0.08);
          }
          /* Reset even-row reordering */
          .svc-item--even .svc-image-panel,
          .svc-item--even .svc-content-panel,
          .svc-item--even .svc-node-col,
          .svc-item--odd .svc-image-panel,
          .svc-item--odd .svc-content-panel,
          .svc-item--odd .svc-node-col {
            order: unset !important;
          }

          /* Image full width, 16:9, no side padding */
          .svc-image-panel { padding: 0; width: 100%; }
          .svc-image-wrap {
            border-radius: 12px;
            aspect-ratio: 16/9;
          }

          /* Hide center node — mobile uses badge on image */
          .svc-node-col { display: none; }

          /* Content below image */
          .svc-content-panel {
            padding: 20px 4px 0;
            width: 100%;
          }
          .svc-content-inner { gap: 10px; }

          .svc-title { font-size: 18px; }
          .svc-desc  { font-size: 14px; }
          .svc-cta   { width: 100%; justify-content: center; padding: 12px 20px; font-size: 14px; }

          /* Last item no border */
          .svc-item:last-child { border-bottom: none; padding-bottom: 0; }
        }

        /* ── Small mobile (≤400px) ── */
        @media (max-width: 400px) {
          .svc-container { padding: 0 12px; }
          .svc-header { padding: 48px 0 28px; }
          .svc-title  { font-size: 17px; }
          .svc-bullet { font-size: 12.5px; }
        }
      `}</style>
    </section>
  );
}
