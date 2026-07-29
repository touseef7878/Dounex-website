'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { team } from '@/app/data';

type TeamMember = {
  name: string;
  role: string;
  bio: string;
  certs: readonly string[];
  avatar: string | null;
};

/* Duplicate cards so the marquee loops seamlessly */
const marqueeItems = [...team, ...team, ...team] as TeamMember[];

export default function Team() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="team" ref={ref} style={{ background: '#F8F9FA', padding: '80px 0' }}>

      {/* Header — padded normally */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.35 }}
        style={{ textAlign: 'center', marginBottom: 52, padding: '0 40px' }}
      >
        <div style={{
          fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 600,
          color: 'var(--blue)', marginBottom: 10,
          letterSpacing: '0.02em', textTransform: 'uppercase',
        }}>
          Team
        </div>
        <h2 style={{ marginBottom: 10, color: '#111827' }}>Meet the Team</h2>
        <p style={{
          fontFamily: 'var(--font-body)', color: '#6B7280',
          fontSize: 16, maxWidth: 380, margin: '0 auto', lineHeight: 1.65,
        }}>
          Two engineers. One mission — ship real, working software.
        </p>
      </motion.div>

      {/* Marquee track — full width, overflow hidden */}
      <div className="team-marquee-wrap" style={{
        width: '100%',
        overflow: 'hidden',
        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
      }}>
        <div className="marquee-track">
          {marqueeItems.map((m, i) => (
            <div key={i} className="marquee-card" style={{
              flexShrink: 0,
              width: 260,
              background: '#fff',
              border: '1px solid #E5E7EB',
              borderRadius: 14,
              padding: '24px 20px',
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              textAlign: 'center',
              marginRight: 20,
            }}>
              {/* Avatar */}
              <div style={{
                width: 68, height: 68, borderRadius: '50%',
                background: '#EBF2FF',
                border: '2px solid #E5E7EB',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 14, flexShrink: 0,
                fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700,
                color: 'var(--blue)', overflow: 'hidden',
              }}>
                {m.avatar
                  ? <Image src={m.avatar} alt={m.name} width={68} height={68} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                  : <span>{m.name.split(' ').map(n => n[0]).slice(0, 2).join('')}</span>
                }
              </div>

              {/* Name */}
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700,
                color: '#111827', marginBottom: 3, lineHeight: 1.3,
              }}>
                {m.name}
              </div>

              {/* Role */}
              <div style={{
                fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500,
                color: 'var(--blue)', marginBottom: 10,
              }}>
                {m.role}
              </div>

              {/* Bio */}
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: 12.5, color: '#6B7280',
                lineHeight: 1.6, marginBottom: 14,
              }}>
                {m.bio}
              </p>

              {/* Certs */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
                {m.certs.map(cert => (
                  <span key={cert} style={{
                    fontFamily: 'var(--font-body)', fontSize: 10.5, fontWeight: 500,
                    color: '#374151', background: '#F3F4F6',
                    border: '1px solid #E5E7EB', borderRadius: 4, padding: '2px 7px',
                  }}>
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .marquee-track {
          display: flex;
          align-items: stretch;
          width: max-content;
          padding: 8px 0 16px;
          /* stopped on desktop */
          animation: none;
        }
        .marquee-card {
          transition: box-shadow 200ms, transform 200ms;
          cursor: default;
        }
        .marquee-card:hover {
          box-shadow: 0 6px 24px rgba(0,0,0,0.09) !important;
          transform: translateY(-3px);
        }
        @keyframes marquee-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(calc(-280px * ${team.length})); }
        }

        /* Desktop: static 2-col grid, no scroll, no mask */
        @media(min-width: 769px){
          .team-marquee-wrap {
            WebkitMaskImage: none !important;
            mask-image: none !important;
            overflow: visible !important;
            padding: 0 40px;
            max-width: 720px;
            margin: 0 auto;
          }
          .marquee-track {
            display: grid !important;
            grid-template-columns: repeat(2, 1fr) !important;
            width: 100% !important;
            gap: 24px !important;
            animation: none !important;
          }
          .marquee-card {
            width: 100% !important;
            margin-right: 0 !important;
          }
          /* hide duplicates */
          .marquee-card:nth-child(n+3) {
            display: none !important;
          }
        }

        /* scrolling only on mobile */
        @media(max-width: 768px){
          .marquee-track {
            animation: marquee-scroll 28s linear infinite !important;
          }
          .marquee-track:hover {
            animation-play-state: paused;
          }
        }
      `}</style>
    </section>
  );
}
