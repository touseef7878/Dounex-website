'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { team } from '@/app/data';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

type TeamMember = {
  name: string; role: string; bio: string;
  certs: readonly string[]; avatar: string | null;
  portfolio?: string;
};

export default function Team() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const members = team as unknown as TeamMember[];

  return (
    <section id="team" ref={ref} className="team-section">
      <div aria-hidden="true" className="team-dotgrid" />

      <motion.div
        className="team-header"
        initial={{ opacity: 0, y: 18 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, ease: EASE_OUT }}
      >
        <div className="team-badge">Team</div>
        <h2 className="team-title">Meet the Team</h2>
        <p className="team-sub">Two engineers. One mission — ship real, working software.</p>
      </motion.div>

      <div className="team-grid-wrap">
        <div className="team-grid">
          {members.map((m, i) => (
            <motion.div
              key={m.name}
              className="team-card"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, ease: EASE_OUT, delay: i * 0.12 }}
            >
              <div className="team-avatar">
                {m.avatar
                  ? <Image src={m.avatar} alt={m.name} width={88} height={88}
                      style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                  : <span className="team-initials">
                      {m.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                    </span>
                }
              </div>
              <div className="team-name">{m.name}</div>
              <div className="team-role">{m.role}</div>
              <p className="team-bio">{m.bio}</p>
              <div className="team-certs">
                {m.certs.map(cert => <span key={cert} className="team-cert">{cert}</span>)}
              </div>
              {m.portfolio && (
                <a
                  href={m.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="team-portfolio-link"
                >
                  Portfolio →
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .team-section {
          background: #040d18; padding: 88px 40px;
          position: relative; overflow: hidden;
        }
        .team-dotgrid {
          position: absolute; inset: 0; pointer-events: none;
          background-image: radial-gradient(circle, rgba(0,255,180,0.055) 1px, transparent 1px);
          background-size: 36px 36px;
        }
        .team-header {
          text-align: center; margin-bottom: 52px;
          position: relative; z-index: 1;
        }
        .team-badge {
          display: inline-block;
          font-family: var(--font-body); font-size: 11px; font-weight: 700;
          color: #00ffb4; background: rgba(0,255,180,0.08);
          border: 1px solid rgba(0,255,180,0.22);
          border-radius: 100px; padding: 5px 16px;
          letter-spacing: 0.16em; text-transform: uppercase; margin-bottom: 18px;
        }
        .team-title { color: #fff; margin-bottom: 10px; }
        .team-sub {
          font-family: var(--font-body); color: rgba(255,255,255,0.45);
          font-size: 16px; max-width: 380px; margin: 0 auto; line-height: 1.65;
        }

        .team-grid-wrap { position: relative; z-index: 1; max-width: 820px; margin: 0 auto; }
        .team-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }

        .team-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 18px; padding: 32px 24px;
          display: flex; flex-direction: column; align-items: center; text-align: center;
          transition: border-color 240ms ease, box-shadow 240ms ease,
                      transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1);
          will-change: transform;
        }
        .team-card:hover {
          border-color: rgba(0,255,180,0.22);
          box-shadow: 0 10px 36px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,255,180,0.12);
          transform: translateY(-4px);
        }
        .team-card:active { transform: translateY(-1px); }

        .team-avatar {
          width: 88px; height: 88px; border-radius: 50%;
          background: rgba(0,255,180,0.08);
          border: 2px solid rgba(0,255,180,0.28);
          overflow: hidden; margin-bottom: 18px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 0 22px rgba(0,255,180,0.18);
          transition: box-shadow 240ms ease;
        }
        .team-card:hover .team-avatar {
          box-shadow: 0 0 32px rgba(0,255,180,0.3);
        }
        .team-initials {
          font-family: var(--font-display); font-size: 24px;
          font-weight: 700; color: #00ffb4;
        }
        .team-name {
          font-family: var(--font-display); font-size: 17px; font-weight: 700;
          color: #fff; margin-bottom: 5px; line-height: 1.3;
        }
        .team-role {
          font-family: var(--font-body); font-size: 13px; font-weight: 500;
          color: #00ffb4; margin-bottom: 14px;
        }
        .team-bio {
          font-family: var(--font-body); font-size: 13.5px;
          color: rgba(255,255,255,0.5); line-height: 1.65; margin-bottom: 18px;
        }
        .team-certs { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
        .team-cert {
          font-family: var(--font-body); font-size: 11px; font-weight: 500;
          color: rgba(255,255,255,0.65);
          background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
          border-radius: 5px; padding: 3px 8px;
          transition: background 150ms ease, border-color 150ms ease;
        }
        .team-cert:hover {
          background: rgba(0,255,180,0.08); border-color: rgba(0,255,180,0.2);
          color: #00ffb4;
        }

        .team-portfolio-link {
          display: inline-block; margin-top: 16px;
          font-family: var(--font-body); font-size: 12px; font-weight: 600;
          color: #00ffb4; letter-spacing: 0.06em;
          text-decoration: none;
          border: 1px solid rgba(0,255,180,0.28);
          border-radius: 100px; padding: 5px 16px;
          background: rgba(0,255,180,0.06);
          transition: background 150ms ease, border-color 150ms ease, color 150ms ease;
        }
        .team-portfolio-link:hover {
          background: rgba(0,255,180,0.14); border-color: rgba(0,255,180,0.5);
          color: #fff;
        }

        @media (max-width: 860px) {
          .team-section   { padding: 72px 28px; }
          .team-grid-wrap { max-width: 600px; }
          .team-avatar    { width: 76px; height: 76px; }
        }
        @media (max-width: 560px) {
          .team-section { padding: 56px 16px 64px; }
          .team-grid    { grid-template-columns: 1fr; gap: 16px; }
          .team-card    { padding: 28px 20px; }
          .team-avatar  { width: 80px; height: 80px; }
          .team-name    { font-size: 16px; }
          .team-bio     { font-size: 13px; }
        }
      `}</style>
    </section>
  );
}
