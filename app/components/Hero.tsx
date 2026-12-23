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
      background: '#040d18',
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
        {/* Dark-left gradient overlay */}
        <div className="img-fade-left" style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to right, #040d18 0%, #040d18 30%, rgba(4,13,24,0.72) 50%, rgba(4,13,24,0.25) 68%, rgba(4,13,24,0.05) 100%)',
          zIndex: 1,
        }} />
        {/* Bottom fade into next section */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 160,
          background: 'linear-gradient(to top, #040d18, transparent)', zIndex: 2,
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
              padding: '5px 14px',
              background: 'rgba(0,255,180,0.08)',
              border: '1px solid rgba(0,255,180,0.22)',
              borderRadius: 100,
            }}
          >
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: '#00ffb4', flexShrink: 0,
              animation: 'pulse-dot 2.5s ease-in-out infinite',
              boxShadow: '0 0 8px rgba(0,255,180,0.6)',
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
            <span style={{
              color: '#00ffb4',
              textShadow: '0 0 24px rgba(0,255,180,0.4)',
            }}>Smart Software</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{
              fontFamily: 'var(--font-body)', fontSize: 17,
              color: 'rgba(255,255,255,0.55)', lineHeight: 1.7,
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
                background: '#00ffb4',
                border: 'none', borderRadius: 8,
                fontFamily: 'var(--font-body)', fontSize: 15, fontWeight: 600,
                color: '#040d18', cursor: 'pointer',
                transition: 'background 150ms, transform 150ms',
                boxShadow: '0 0 20px rgba(0,255,180,0.3)',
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
                border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8,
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
        .cta-primary:hover   { background: #00e6a0 !important; transform: translateY(-1px) !important; }
        .cta-secondary:hover { border-color: rgba(0,255,180,0.35) !important; background: rgba(0,255,180,0.05) !important; }

        @media(max-width:860px){
          .img-fade-left {
            background: rgba(4,13,24,0.88) !important;
          }
          .hero-content { padding: 70px 24px 36px !important; }
          .hero-copy    { max-width:100% !important; }
        }
      `}</style>
    </section>
  );
}
