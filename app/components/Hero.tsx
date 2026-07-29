'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section style={{
      paddingTop: 90,
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--color-primary)',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Full-width background image */}
      <div className="hero-img-wrap" style={{
        position: 'absolute', top: 90, left: 0, right: 0, bottom: 0, zIndex: 0,
      }}>
        <Image
          src="/home.png" alt="Duonex tech background" fill priority
          quality={100}
          style={{ objectFit: 'cover', objectPosition: '68% center', opacity: 1 }}
          sizes="100vw"
        />
        {/* Strong dark on left for text, lighter on right to show image */}
        <div className="img-fade-left" style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to right, #0F1117 0%, #0F1117 32%, rgba(15,17,23,0.65) 50%, rgba(15,17,23,0.20) 68%, rgba(15,17,23,0.05) 100%)',
          zIndex: 1,
        }} />
        {/* Bottom fade */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 120,
          background: 'linear-gradient(to top, #0F1117, transparent)', zIndex: 2,
        }} />
      </div>

      {/* Content */}
      <div className="hero-content" style={{
        position: 'relative', zIndex: 3, flex: 1,
        maxWidth: 1200, margin: '0 auto', width: '100%',
        padding: '100px 40px 60px',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
      }}>
        <div className="hero-copy" style={{ maxWidth: 560 }}>

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              marginBottom: 24,
              padding: '5px 12px',
              background: 'rgba(26,109,255,0.12)',
              border: '1px solid rgba(26,109,255,0.25)',
              borderRadius: 20,
            }}
          >
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: '#22C55E', flexShrink: 0,
              animation: 'pulse-dot 2.5s ease-in-out infinite',
            }} />
            <span style={{
              fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500,
              color: 'rgba(255,255,255,0.85)', letterSpacing: '0',
            }}>
              Available for new projects
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            style={{ marginBottom: 20, color: '#fff' }}
          >
            Building the Future<br />
            with{' '}
            <span style={{ color: 'var(--blue)' }}>Smart Software</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{
              fontFamily: 'var(--font-body)', fontSize: 17,
              color: 'rgba(255,255,255,0.62)', lineHeight: 1.7,
              maxWidth: 460, marginBottom: 36, fontWeight: 400,
            }}
          >
            We design, build and deliver software solutions that drive
            growth and transform ideas into reality.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.27 }}
            style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}
          >
            <button
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="cta-primary"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 7,
                padding: '11px 24px',
                background: 'var(--color-accent)', border: 'none', borderRadius: 7,
                fontFamily: 'var(--font-body)', fontSize: 15, fontWeight: 500,
                color: '#fff', cursor: 'pointer',
                transition: 'background 150ms',
              }}
            >
              Our Services <ArrowRight size={15} />
            </button>

            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="cta-secondary"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 7,
                padding: '11px 24px',
                background: 'none',
                border: '1px solid var(--color-muted)', borderRadius: 7,
                fontFamily: 'var(--font-body)', fontSize: 15, fontWeight: 400,
                color: 'rgba(255,255,255,0.85)', cursor: 'pointer',
                transition: 'border-color 150ms, background 150ms',
              }}
            >
              View Portfolio
            </button>
          </motion.div>
        </div>
      </div>

      <style>{`
        .cta-primary:hover   { background: var(--blue-hover) !important; }
        .cta-secondary:hover { border-color: rgba(255,255,255,0.4) !important; background: rgba(255,255,255,0.05) !important; }

        @media(max-width:860px){
          .img-fade-left {
            background: rgba(15,17,23,0.82) !important;
          }
          .hero-content { padding: 70px 24px 36px !important; }
          .hero-copy    { max-width:100% !important; }
        }
        @media(max-width:520px){
          .stats-row { grid-template-columns:1fr 1fr !important; gap:20px !important; padding:20px 24px !important; }
          .stat-cell { border-right:none !important; padding:0 !important; }
        }
      `}</style>
    </section>
  );
}
