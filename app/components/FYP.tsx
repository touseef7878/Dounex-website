'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MessageSquare } from 'lucide-react';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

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

function StepCard({ step, delay, inView }: { step: typeof steps[0]; delay: number; inView: boolean }) {
  return (
    <motion.div
      className="fyp-step-card"
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.48, ease: EASE_OUT, delay }}
    >
      <div className="fyp-step-badge">{step.num}</div>
      <div className="fyp-step-dot-wrap"><div className="fyp-step-dot" /></div>
      <div className="fyp-step-text">
        <div className="fyp-step-title">{step.title}</div>
        <div className="fyp-step-desc">{step.desc}</div>
      </div>
    </motion.div>
  );
}

export default function FYP() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="fyp" ref={ref} className="fyp-section">
      <div aria-hidden="true" className="fyp-dotgrid" />

      <div className="fyp-container">
        <motion.div
          className="fyp-header"
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: EASE_OUT }}
        >
          <div className="fyp-badge">For CS Students</div>
          <h2 className="fyp-title">FYP Guidance & Mentorship</h2>
          <p className="fyp-sub">From idea to defence — a structured process that ships real, impressive projects.</p>
        </motion.div>

        <div className="fyp-grid">
          {steps.map((step, i) => (
            <StepCard key={step.num} step={step} delay={i * 0.07} inView={inView} />
          ))}
        </div>

        <div className="fyp-bottom">
          <motion.div
            className="fyp-domains"
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.48 }}
          >
            <div className="fyp-domains-label">Domains we mentor in</div>
            <div className="fyp-domains-list">
              {domains.map(d => <span key={d} className="fyp-domain-tag">{d}</span>)}
            </div>
          </motion.div>

          <motion.div
            className="fyp-cta-card"
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.56 }}
          >
            <div className="fyp-cta-status">
              <span className="fyp-cta-dot" />
              <span>Taking new FYP clients</span>
            </div>
            <h3 className="fyp-cta-heading">Ready to start?</h3>
            <p className="fyp-cta-body">Send your university &amp; topic ideas. We reply within 24 hours.</p>
            <a
              href={`https://wa.me/923476992071?text=${encodeURIComponent("Hi, I need FYP guidance. My university is ___ and I'm interested in ___.")}`}
              target="_blank" rel="noopener noreferrer"
              className="fyp-btn"
            >
              <MessageSquare size={15} /> WhatsApp us
            </a>
          </motion.div>
        </div>
      </div>

      <style>{`
        .fyp-section {
          background: #040d18; padding: 88px 40px;
          position: relative; overflow: hidden;
        }
        .fyp-dotgrid {
          position: absolute; inset: 0; pointer-events: none;
          background-image: radial-gradient(circle, rgba(0,255,180,0.055) 1px, transparent 1px);
          background-size: 36px 36px;
        }
        .fyp-container { max-width: 1100px; margin: 0 auto; position: relative; z-index: 1; }

        .fyp-header { text-align: center; margin-bottom: 52px; }
        .fyp-badge {
          display: inline-block;
          font-family: var(--font-body); font-size: 11px; font-weight: 700;
          color: #00ffb4; background: rgba(0,255,180,0.08);
          border: 1px solid rgba(0,255,180,0.22);
          border-radius: 100px; padding: 5px 16px;
          letter-spacing: 0.16em; text-transform: uppercase; margin-bottom: 18px;
        }
        .fyp-title { color: #fff; margin-bottom: 10px; }
        .fyp-sub {
          font-family: var(--font-body); color: rgba(255,255,255,0.45);
          font-size: 16px; max-width: 480px; margin: 0 auto; line-height: 1.65;
        }

        .fyp-grid {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 16px; margin-bottom: 52px;
        }
        .fyp-step-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(0,255,180,0.14);
          border-radius: 14px; padding: 22px 18px 18px 20px;
          position: relative; display: flex; align-items: flex-start; gap: 14px;
          transition: box-shadow 240ms ease, transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1),
                      border-color 240ms ease;
          will-change: transform;
        }
        .fyp-step-card:hover {
          box-shadow: 0 8px 28px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,255,180,0.18);
          border-color: rgba(0,255,180,0.28);
          transform: translateY(-3px);
        }
        .fyp-step-card:active { transform: translateY(-1px); }

        .fyp-step-badge {
          position: absolute; top: -11px; left: 14px;
          background: #00ffb4; color: #040d18;
          font-family: var(--font-body); font-size: 10px; font-weight: 800;
          border-radius: 20px; padding: 2px 9px; letter-spacing: 0.06em;
          white-space: nowrap; box-shadow: 0 0 10px rgba(0,255,180,0.4);
        }
        .fyp-step-dot-wrap {
          width: 32px; height: 32px; border-radius: 50%; flex-shrink: 0; margin-top: 4px;
          background: rgba(0,255,180,0.08); border: 1px solid rgba(0,255,180,0.2);
          display: flex; align-items: center; justify-content: center;
        }
        .fyp-step-dot { width: 8px; height: 8px; border-radius: 50%; background: #00ffb4; opacity: 0.9; }
        .fyp-step-text { padding-top: 2px; }
        .fyp-step-title {
          font-family: var(--font-display); font-size: 14px; font-weight: 700;
          color: #fff; margin-bottom: 5px; letter-spacing: -0.01em;
        }
        .fyp-step-desc {
          font-family: var(--font-body); font-size: 12.5px;
          color: rgba(255,255,255,0.5); line-height: 1.55;
        }

        .fyp-bottom {
          display: grid; grid-template-columns: 1fr 300px;
          gap: 32px; align-items: start;
        }
        .fyp-domains-label {
          font-family: var(--font-body); font-size: 11px; font-weight: 700;
          color: rgba(255,255,255,0.35); letter-spacing: 0.1em;
          text-transform: uppercase; margin-bottom: 12px;
        }
        .fyp-domains-list { display: flex; flex-wrap: wrap; gap: 7px; }
        .fyp-domain-tag {
          font-family: var(--font-body); font-size: 13px; font-weight: 500;
          color: rgba(255,255,255,0.65);
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1);
          border-radius: 6px; padding: 5px 12px;
          transition: background 150ms ease, border-color 150ms ease;
        }
        .fyp-domain-tag:hover {
          background: rgba(0,255,180,0.07); border-color: rgba(0,255,180,0.2);
        }

        .fyp-cta-card {
          background: rgba(0,255,180,0.05); border: 1px solid rgba(0,255,180,0.18);
          border-radius: 16px; padding: 24px 24px 28px;
        }
        .fyp-cta-status {
          display: flex; align-items: center; gap: 7px; margin-bottom: 10px;
          font-family: var(--font-body); font-size: 13px; font-weight: 500; color: #00ffb4;
        }
        .fyp-cta-dot {
          width: 7px; height: 7px; border-radius: 50%; background: #00ffb4; flex-shrink: 0;
          animation: pulse-dot 2.5s ease-in-out infinite;
          box-shadow: 0 0 8px rgba(0,255,180,0.5);
        }
        .fyp-cta-heading {
          font-family: var(--font-display); font-size: 17px; font-weight: 700;
          color: #fff; margin-bottom: 7px; letter-spacing: -0.01em;
        }
        .fyp-cta-body {
          font-family: var(--font-body); font-size: 13.5px;
          color: rgba(255,255,255,0.45); line-height: 1.6; margin-bottom: 18px;
        }
        .fyp-btn {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 9px 18px; background: #00ffb4; border-radius: 8px;
          font-family: var(--font-body); font-size: 13px; font-weight: 600;
          color: #040d18; text-decoration: none;
          transition: background 180ms ease, transform 180ms ease, box-shadow 180ms ease;
          box-shadow: 0 0 14px rgba(0,255,180,0.28);
          width: 100%; justify-content: center; will-change: transform;
        }
        .fyp-btn:hover {
          background: #00e6a0;
          transform: translateY(-2px);
          box-shadow: 0 4px 20px rgba(0,255,180,0.38);
        }
        .fyp-btn:active { transform: translateY(0); }

        @media (max-width: 900px) {
          .fyp-section { padding: 72px 28px; }
          .fyp-grid    { grid-template-columns: repeat(2, 1fr); }
          .fyp-bottom  { grid-template-columns: 1fr; gap: 28px; }
        }
        @media (max-width: 560px) {
          .fyp-section  { padding: 56px 16px 64px; }
          .fyp-grid     { grid-template-columns: 1fr; gap: 20px; }
          .fyp-step-card { padding: 22px 16px 16px; }
          .fyp-sub      { font-size: 15px; }
          .fyp-cta-card { padding: 20px 18px 24px; }
        }
        @media (max-width: 360px) {
          .fyp-domain-tag { font-size: 12px; padding: 4px 10px; }
        }
      `}</style>
    </section>
  );
}
