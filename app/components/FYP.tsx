'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, ArrowDown, MessageSquare } from 'lucide-react';

const steps = [
  { num: '01', title: 'Topic Selection',   desc: 'Novel, feasible, impressive to evaluators.' },
  { num: '02', title: 'Architecture',      desc: 'Schema, API, ML pipeline, deployment plan.' },
  { num: '03', title: 'Implementation',    desc: 'Production-grade code — built with you.' },
  { num: '04', title: 'Documentation',     desc: 'IEEE reports, demo videos, presentations.' },
  { num: '05', title: 'Mentorship',        desc: 'Weekly syncs to unblock and course-correct.' },
  { num: '06', title: 'Defence Prep',      desc: 'Mock viva, Q&A prep, presentation coaching.' },
];

const domains = [
  'Computer Science', 'Machine Learning', 'Artificial Intelligence',
  'Web Development', 'Computer Vision', 'NLP', 'Data Science', 'IoT Systems',
];

/* ── Single step card ── */
function StepCard({ step, delay, inView }: { step: typeof steps[0]; delay: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.32, delay }}
      className="fyp-step-card"
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(0,255,180,0.14)',
        borderRadius: 14,
        padding: '20px 18px 18px 20px',
        position: 'relative',
        display: 'flex', alignItems: 'flex-start', gap: 14,
        transition: 'box-shadow 200ms, transform 200ms, border-color 200ms',
        flex: '1 1 0',
        minWidth: 0,
      }}
    >
      {/* Number badge */}
      <div style={{
        position: 'absolute', top: -11, left: 14,
        background: '#00ffb4', color: '#040d18',
        fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 800,
        borderRadius: 20, padding: '2px 9px', letterSpacing: '0.06em',
        whiteSpace: 'nowrap',
        boxShadow: '0 0 10px rgba(0,255,180,0.4)',
      }}>
        {step.num}
      </div>

      {/* Dot icon */}
      <div style={{
        width: 34, height: 34, borderRadius: '50%',
        background: 'rgba(0,255,180,0.08)',
        border: '1px solid rgba(0,255,180,0.2)',
        flexShrink: 0, marginTop: 6,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#00ffb4', opacity: 0.9 }} />
      </div>

      <div style={{ paddingTop: 4 }}>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700,
          color: '#fff', marginBottom: 4, letterSpacing: '-0.01em',
        }}>
          {step.title}
        </div>
        <div style={{
          fontFamily: 'var(--font-body)', fontSize: 12.5,
          color: 'rgba(255,255,255,0.5)', lineHeight: 1.55,
        }}>
          {step.desc}
        </div>
      </div>
    </motion.div>
  );
}

/* ── Horizontal arrow between cards ── */
function HArrow({ delay, inView }: { delay: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.2, delay }}
      style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}
    >
      <div style={{ width: 28, height: 1, background: 'rgba(0,255,180,0.25)' }} />
      <ArrowRight size={13} color="rgba(0,255,180,0.5)" strokeWidth={2} style={{ marginLeft: -3 }} />
    </motion.div>
  );
}

/* ── Vertical down arrow ── */
function VArrow({ delay, inView, alignRight }: { delay: number; inView: boolean; alignRight?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.2, delay }}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        alignSelf: alignRight ? 'flex-end' : 'flex-start',
        marginRight: alignRight ? 104 : 0,
        marginLeft: alignRight ? 0 : 104,
      }}
    >
      <div style={{ width: 1, height: 24, background: 'rgba(0,255,180,0.25)' }} />
      <ArrowDown size={13} color="rgba(0,255,180,0.5)" strokeWidth={2} style={{ marginTop: -3 }} />
    </motion.div>
  );
}

export default function FYP() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="fyp" ref={ref} style={{
      background: '#040d18',
      padding: '88px 40px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Dot-grid background */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle, rgba(0,255,180,0.055) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.35 }}
          style={{ marginBottom: 56, textAlign: 'center' }}
        >
          <div style={{
            display: 'inline-block',
            fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 700,
            color: '#00ffb4',
            background: 'rgba(0,255,180,0.08)',
            border: '1px solid rgba(0,255,180,0.22)',
            borderRadius: 100, padding: '5px 16px',
            letterSpacing: '0.16em', textTransform: 'uppercase',
            marginBottom: 20,
          }}>
            For CS Students
          </div>
          <h2 style={{ marginBottom: 10, color: '#fff' }}>FYP Guidance & Mentorship</h2>
          <p style={{
            fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.45)',
            fontSize: 16, maxWidth: 480, margin: '0 auto', lineHeight: 1.65,
          }}>
            From idea to defence — a structured process that ships real, impressive projects.
          </p>
        </motion.div>

        {/* ── DESKTOP: snake flow diagram ── */}
        <div className="fyp-desktop">
          <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 0 }}>
            <StepCard step={steps[0]} delay={0.05} inView={inView} />
            <HArrow delay={0.15} inView={inView} />
            <StepCard step={steps[1]} delay={0.10} inView={inView} />
            <HArrow delay={0.20} inView={inView} />
            <StepCard step={steps[2]} delay={0.15} inView={inView} />
          </div>

          <VArrow delay={0.28} inView={inView} alignRight />

          <div style={{ display: 'flex', alignItems: 'center', gap: 0, flexDirection: 'row-reverse', marginBottom: 0 }}>
            <StepCard step={steps[3]} delay={0.32} inView={inView} />
            <HArrow delay={0.38} inView={inView} />
            <StepCard step={steps[4]} delay={0.37} inView={inView} />
            <HArrow delay={0.43} inView={inView} />
            <StepCard step={steps[5]} delay={0.42} inView={inView} />
          </div>
        </div>

        {/* ── MOBILE: vertical timeline ── */}
        <div className="fyp-mobile">
          {steps.map((step, i) => (
            <div key={step.num}>
              <StepCard step={step} delay={i * 0.07} inView={inView} />
              {i < steps.length - 1 && (
                <div style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
                  marginLeft: 30, marginTop: 2,
                }}>
                  <div style={{ width: 1, height: 20, background: 'rgba(0,255,180,0.2)' }} />
                  <div style={{
                    width: 0, height: 0,
                    borderLeft: '4px solid transparent',
                    borderRight: '4px solid transparent',
                    borderTop: '5px solid rgba(0,255,180,0.35)',
                    marginLeft: -3,
                  }} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ── Bottom: domains + CTA ── */}
        <div className="fyp-bottom" style={{
          display: 'grid', gridTemplateColumns: '1fr auto',
          gap: 48, alignItems: 'start', marginTop: 56,
        }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.35, delay: 0.55 }}
          >
            <div style={{
              fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 700,
              color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em',
              textTransform: 'uppercase', marginBottom: 12,
            }}>
              Domains we mentor in
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {domains.map(d => (
                <span key={d} style={{
                  fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500,
                  color: 'rgba(255,255,255,0.65)',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 6, padding: '5px 12px',
                }}>{d}</span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.35, delay: 0.6 }}
            style={{
              background: 'rgba(0,255,180,0.05)',
              border: '1px solid rgba(0,255,180,0.18)',
              borderRadius: 16, padding: '24px 28px', minWidth: 260,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
              <span style={{
                width: 7, height: 7, borderRadius: '50%',
                background: '#00ffb4',
                animation: 'pulse-dot 2.5s ease-in-out infinite',
                flexShrink: 0,
                boxShadow: '0 0 8px rgba(0,255,180,0.5)',
              }} />
              <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500, color: '#00ffb4' }}>
                Taking new FYP clients
              </span>
            </div>
            <h3 style={{
              fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700,
              color: '#fff', marginBottom: 7, letterSpacing: '-0.01em',
            }}>
              Ready to start?
            </h3>
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: 13.5,
              color: 'rgba(255,255,255,0.45)',
              lineHeight: 1.6, marginBottom: 18,
            }}>
              Send your university & topic ideas. We reply within 24 hours.
            </p>
            <a
              href={`https://wa.me/923476992071?text=${encodeURIComponent("Hi, I need FYP guidance. My university is ___ and I'm interested in ___.")}`}
              target="_blank" rel="noopener noreferrer"
              className="fyp-btn"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '10px 20px', background: '#00ffb4', borderRadius: 8,
                fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 600,
                color: '#040d18', textDecoration: 'none', transition: 'background 150ms, transform 150ms',
                boxShadow: '0 0 16px rgba(0,255,180,0.3)',
              }}
            >
              <MessageSquare size={15} /> WhatsApp us
            </a>
          </motion.div>
        </div>
      </div>

      <style>{`
        .fyp-btn:hover { background: #00e6a0 !important; transform: translateY(-1px) !important; }
        .fyp-step-card:hover {
          box-shadow: 0 6px 24px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,255,180,0.18) !important;
          border-color: rgba(0,255,180,0.28) !important;
          transform: translateY(-2px) !important;
        }

        .fyp-desktop { display: block; }
        .fyp-mobile  { display: none; }

        @media(max-width:760px){
          .fyp-desktop { display: none !important; }
          .fyp-mobile  { display: flex !important; flex-direction: column; gap: 0; }
          .fyp-bottom {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
          #fyp { padding: 60px 20px !important; }
        }
      `}</style>
    </section>
  );
}
