'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Brain, Layers, Pen, GraduationCap, BookOpen, MessageSquare, Plus, Minus } from 'lucide-react';
import { services } from '@/app/data';

const iconMap = { Brain, Layers, Pen, GraduationCap, BookOpen, MessageSquare };

/* Map service id → image file */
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

function ServiceRow({ svc, index, total }: {
  svc: typeof services[number];
  index: number;
  total: number;
}) {
  const [open, setOpen] = useState(false);
  const Icon  = iconMap[svc.icon as keyof typeof iconMap];
  const d     = details[svc.id];
  const img   = serviceImages[svc.id];

  const rowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.12, 0.85, 1], [0, 1, 1, 0.7]);
  const y       = useTransform(scrollYProgress, [0, 0.12], [20, 0]);

  const waMsg = `https://wa.me/923476992071?text=${encodeURIComponent(`Hi Duonex, I'm interested in: ${svc.title}`)}`;

  return (
    <motion.div ref={rowRef} style={{ opacity, y }}>
      <div
        className="svc-row-inner"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.3fr',
          borderBottom: '1px solid #E5E7EB',
          minHeight: 280,
        }}
      >
        {/* ── LEFT: image background + number + icon + title + tags ── */}
        <div className="svc-col-left" style={{
          position: 'relative',
          overflow: 'hidden',
          borderRight: '1px solid #E5E7EB',
          minHeight: 260,
        }}>
          {/* Background image */}
          <Image
            src={img}
            alt={svc.title}
            fill
            sizes="(max-width:960px) 50vw, 33vw"
            style={{ objectFit: 'cover', objectPosition: 'center', transition: 'transform 400ms ease' }}
            className="svc-img"
          />
          {/* Dark overlay so text is readable */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(135deg, rgba(10,15,30,0.82) 0%, rgba(10,15,30,0.55) 100%)',
          }} />

          {/* Content on top */}
          <div style={{
            position: 'relative', zIndex: 2,
            padding: '36px 32px',
            height: '100%',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          }}>
            {/* Top: number + icon + title */}
            <div>
              <div style={{
                fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 700,
                color: 'rgba(255,255,255,0.5)', letterSpacing: '0.12em',
                marginBottom: 20, textTransform: 'uppercase',
              }}>
                {String(index + 1).padStart(2, '0')}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 0 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: 'rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {Icon && <Icon size={19} color="#fff" strokeWidth={2} />}
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(17px, 2vw, 22px)',
                  fontWeight: 700, color: '#fff',
                  lineHeight: 1.25, letterSpacing: '-0.02em',
                  margin: 0,
                }}>
                  {svc.title}
                </h3>
              </div>
            </div>

            {/* Bottom: tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {svc.tags.map(tag => (
                <span key={tag} style={{
                  fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500,
                  color: 'rgba(255,255,255,0.9)',
                  background: 'rgba(255,255,255,0.12)',
                  backdropFilter: 'blur(4px)',
                  border: '1px solid rgba(255,255,255,0.18)',
                  borderRadius: 5, padding: '3px 9px',
                }}>{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* ── MIDDLE: description + expand ── */}
        <div className="svc-col-mid" style={{
          padding: '44px 40px',
          borderRight: '1px solid #E5E7EB',
          display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16,
        }}>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: 15, color: '#4B5563',
            lineHeight: 1.75, margin: 0,
          }}>
            {svc.description}
          </p>

          <div>
            <button
              onClick={() => setOpen(v => !v)}
              className="svc-expand-btn"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: 'none', border: '1px solid #D1D5DB',
                borderRadius: 7, padding: '7px 13px',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500,
                color: '#374151',
                transition: 'border-color 150ms, background 150ms',
              }}
            >
              {open ? <><Minus size={12} /> Less</> : <><Plus size={12} /> What&apos;s included</>}
            </button>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  key="detail"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.26, ease: [0.4, 0, 0.2, 1] }}
                  style={{ overflow: 'hidden' }}
                >
                  <div style={{ paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {d.bullets.map((b, bi) => (
                      <div key={bi} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                        <span style={{
                          width: 4, height: 4, borderRadius: '50%',
                          background: 'var(--blue)', flexShrink: 0, marginTop: 8,
                        }} />
                        <span style={{
                          fontFamily: 'var(--font-body)', fontSize: 13.5,
                          color: '#4B5563', lineHeight: 1.65,
                        }}>{b}</span>
                      </div>
                    ))}
                    <a
                      href={waMsg}
                      target="_blank" rel="noopener noreferrer"
                      className="svc-cta-link"
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: 6,
                        marginTop: 4, padding: '8px 18px',
                        background: 'var(--blue)', borderRadius: 7,
                        fontFamily: 'var(--font-body)', fontSize: 13.5, fontWeight: 500,
                        color: '#fff', textDecoration: 'none', width: 'fit-content',
                        transition: 'background 150ms',
                      }}
                    >
                      {d.cta} →
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" style={{ background: '#fff', padding: '0 40px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Header */}
        <div className="svc-header" style={{ padding: '80px 0 48px', maxWidth: 560 }}>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 600,
            color: 'var(--blue)', marginBottom: 12, letterSpacing: '0.02em',
            textTransform: 'uppercase',
          }}>
            What we do
          </div>
          <h2 style={{ marginBottom: 14, color: '#111827' }}>Our Services</h2>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: 16, color: '#6B7280',
            lineHeight: 1.7, maxWidth: 460,
          }}>
            End-to-end software — from production ML systems to FYP guidance.
            Click <strong style={{ color: '#374151', fontWeight: 600 }}>+</strong> on any service to see what&apos;s included.
          </p>
        </div>

        {/* Rows */}
        <div style={{ paddingBottom: 80 }}>
          {services.map((svc, i) => (
            <ServiceRow key={svc.id} svc={svc} index={i} total={services.length} />
          ))}
        </div>
      </div>

      <style>{`
        .svc-expand-btn:hover { border-color: #9CA3AF !important; background: #F9FAFB !important; }
        .svc-cta-link:hover   { background: var(--blue-hover) !important; }
        .svc-row-inner:hover .svc-img { transform: scale(1.05) !important; }

        @media(max-width:620px){
          .svc-row-inner {
            grid-template-columns: 1fr !important;
          }
          /* image-left panel: fixed height on mobile so image shows */
          .svc-col-left {
            min-height: 220px !important;
            border-right: none !important;
            border-bottom: 1px solid #E5E7EB !important;
          }
          .svc-col-mid {
            padding: 24px 20px 32px 20px !important;
            border-right: none !important;
          }
          #services {
            padding-left: 0 !important;
            padding-right: 0 !important;
          }
          .svc-header {
            padding: 48px 16px 28px 16px !important;
          }
        }
      `}</style>
    </section>
  );
}
