'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

/* Shared easing used throughout the site */
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 18 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.55, ease: EASE_OUT, delay },
});

export default function Hero() {
  return (
    <section className="hero-section">
      {/* Background image */}
      <div className="hero-img-wrap">
        <Image
          src="/home.png" alt="Duonex tech background" fill priority
          quality={90}
          style={{ objectFit: 'cover', objectPosition: '68% center' }}
          sizes="100vw"
        />
        <div className="img-fade-left" />
        <div className="img-fade-bottom" />
      </div>

      {/* Content */}
      <div className="hero-content">
        <div className="hero-copy">

          {/* Eyebrow */}
          <motion.div className="hero-eyebrow" {...fadeUp(0.05)}>
            <span className="eyebrow-dot" />
            <span className="eyebrow-text">Available for new projects</span>
          </motion.div>

          {/* Headline */}
          <motion.h1 className="hero-h1" {...fadeUp(0.14)}>
            Building the Future<br />
            with{' '}
            <span className="hero-accent">Smart Software</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p className="hero-sub" {...fadeUp(0.22)}>
            We design, build and deliver software solutions that drive
            growth and transform ideas into reality.
          </motion.p>

          {/* CTAs */}
          <motion.div className="hero-ctas" {...fadeUp(0.3)}>
            <button
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="cta-primary"
            >
              Our Services <ArrowRight size={14} />
            </button>
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="cta-secondary"
            >
              View Portfolio
            </button>
          </motion.div>
        </div>
      </div>

      <style>{`
        .hero-section {
          padding-top: 90px;
          min-height: 100svh;
          display: flex; flex-direction: column;
          background: #040d18;
          position: relative; overflow: hidden;
        }

        /* Background */
        .hero-img-wrap {
          position: absolute; top: 90px; left: 0; right: 0; bottom: 0; z-index: 0;
        }
        .img-fade-left {
          position: absolute; inset: 0; z-index: 1;
          background: linear-gradient(to right,
            #040d18 0%, #040d18 28%,
            rgba(4,13,24,0.70) 48%,
            rgba(4,13,24,0.22) 66%,
            transparent 100%);
        }
        .img-fade-bottom {
          position: absolute; bottom: 0; left: 0; right: 0; height: 180px; z-index: 2;
          background: linear-gradient(to top, #040d18, transparent);
        }

        /* Content */
        .hero-content {
          position: relative; z-index: 3; flex: 1;
          max-width: 1200px; margin: 0 auto; width: 100%;
          padding: 48px 40px 60px;
          display: flex; flex-direction: column; justify-content: center;
        }
        .hero-copy { max-width: 560px; }

        /* Eyebrow */
        .hero-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          margin-bottom: 22px;
          padding: 5px 14px;
          background: rgba(0,255,180,0.08);
          border: 1px solid rgba(0,255,180,0.22);
          border-radius: 100px;
        }
        .eyebrow-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #00ffb4; flex-shrink: 0;
          animation: pulse-dot 2.5s ease-in-out infinite;
          box-shadow: 0 0 8px rgba(0,255,180,0.6);
        }
        .eyebrow-text {
          font-family: var(--font-body); font-size: 13px; font-weight: 500;
          color: rgba(255,255,255,0.85);
        }

        /* Headline */
        .hero-h1 { margin-bottom: 18px; color: #fff; }
        .hero-accent {
          color: #00ffb4;
          text-shadow: 0 0 32px rgba(0,255,180,0.38);
        }

        /* Sub */
        .hero-sub {
          font-family: var(--font-body); font-size: 17px;
          color: rgba(255,255,255,0.52); line-height: 1.72;
          max-width: 460px; margin-bottom: 34px; font-weight: 400;
        }

        /* CTAs */
        .hero-ctas { display: flex; gap: 12px; flex-wrap: wrap; }

        .cta-primary {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 10px 20px;
          background: #00ffb4; border: none; border-radius: 8px;
          font-family: var(--font-body); font-size: 14px; font-weight: 600;
          color: #040d18; cursor: pointer; white-space: nowrap;
          box-shadow: 0 0 18px rgba(0,255,180,0.28);
          transition: background 180ms ease, transform 180ms ease, box-shadow 180ms ease;
          will-change: transform;
        }
        .cta-primary:hover {
          background: #00e6a0;
          transform: translateY(-2px);
          box-shadow: 0 0 28px rgba(0,255,180,0.4);
        }
        .cta-primary:active { transform: translateY(0); }

        .cta-secondary {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 10px 20px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.18); border-radius: 8px;
          font-family: var(--font-body); font-size: 14px; font-weight: 400;
          color: rgba(255,255,255,0.82); cursor: pointer; white-space: nowrap;
          transition: border-color 180ms ease, background 180ms ease, transform 180ms ease;
          will-change: transform;
        }
        .cta-secondary:hover {
          border-color: rgba(0,255,180,0.35);
          background: rgba(0,255,180,0.06);
          transform: translateY(-2px);
        }
        .cta-secondary:active { transform: translateY(0); }

        /* Tablet */
        @media (max-width: 860px) {
          .img-fade-left { background: rgba(4,13,24,0.88) !important; }
          .hero-content  { padding: 36px 24px 48px; }
          .hero-copy     { max-width: 100%; }
        }
        /* Mobile */
        @media (max-width: 480px) {
          .hero-content { padding: 28px 20px 40px; }
          .hero-ctas    { gap: 10px; }
          .cta-primary,
          .cta-secondary { padding: 10px 18px; font-size: 13px; }
        }
      `}</style>
    </section>
  );
}
