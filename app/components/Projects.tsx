'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { GitBranch, ExternalLink, ArrowRight } from 'lucide-react';
import { projects } from '@/app/data';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function Projects() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="projects" ref={ref} className="proj-section">
      <div aria-hidden="true" className="proj-dotgrid" />

      <div className="proj-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="proj-header"
        >
          <div className="proj-badge">Work</div>
          <h2 className="proj-title">Our Projects</h2>
          <p className="proj-sub">Real systems in production — not mockups, not demos.</p>
        </motion.div>

        <div className="proj-grid">
          {projects.map((proj, i) => (
            <motion.div key={proj.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease: EASE_OUT, delay: i * 0.08 }}
              className="proj-card-wrap"
            >
              <div className="proj-card">
                <div className="proj-img-wrap">
                  <Image src={proj.image} alt={proj.name} fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 600px) 100vw, 50vw"
                    className="proj-img"
                  />
                </div>
                <div className="proj-body">
                  <h3 className="proj-name">{proj.name}</h3>
                  <p className="proj-tagline">{proj.tagline}</p>
                  <p className="proj-desc">{proj.description}</p>
                  <div className="proj-tags">
                    {proj.tags.map(tag => <span key={tag} className="proj-tag">{tag}</span>)}
                  </div>
                  <div className="proj-links">
                    {proj.live && (
                      <a href={proj.live} target="_blank" rel="noopener noreferrer" className="proj-link proj-link--primary">
                        <ExternalLink size={12} /> Live Demo <ArrowRight size={11} />
                      </a>
                    )}
                    {proj.github && (
                      <a href={proj.github} target="_blank" rel="noopener noreferrer" className="proj-link proj-link--ghost">
                        <GitBranch size={12} /> GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="proj-more">More projects coming soon</p>
      </div>

      <style>{`
        .proj-section {
          background: #040d18; padding: 88px 40px; position: relative;
        }
        .proj-dotgrid {
          position: absolute; inset: 0; pointer-events: none;
          background-image: radial-gradient(circle, rgba(0,255,180,0.06) 1px, transparent 1px);
          background-size: 36px 36px;
        }
        .proj-container { max-width: 1160px; margin: 0 auto; position: relative; z-index: 1; }
        .proj-header    { margin-bottom: 48px; }
        .proj-badge {
          display: inline-block;
          font-family: var(--font-body); font-size: 11px; font-weight: 700;
          color: #00ffb4; background: rgba(0,255,180,0.08);
          border: 1px solid rgba(0,255,180,0.22);
          border-radius: 100px; padding: 5px 16px;
          letter-spacing: 0.16em; text-transform: uppercase; margin-bottom: 18px;
        }
        .proj-title { color: #fff; margin-bottom: 10px; }
        .proj-sub {
          font-family: var(--font-body); color: rgba(255,255,255,0.45);
          font-size: 16px; max-width: 440px; line-height: 1.65;
        }

        .proj-grid {
          display: grid; grid-template-columns: repeat(2, 1fr);
          gap: 20px; align-items: stretch;
        }
        .proj-card-wrap { height: 100%; }
        .proj-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 14px; overflow: hidden;
          height: 100%; display: flex; flex-direction: column;
          transition: border-color 240ms ease, box-shadow 240ms ease, transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1);
          will-change: transform;
        }
        .proj-card:hover {
          border-color: rgba(0,255,180,0.22);
          box-shadow: 0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,255,180,0.1);
          transform: translateY(-3px);
        }
        .proj-card:active { transform: translateY(-1px); }

        .proj-img-wrap {
          position: relative; height: 200px; overflow: hidden;
          background: rgba(255,255,255,0.03); flex-shrink: 0;
        }
        .proj-img { transition: transform 600ms cubic-bezier(0.25, 0.46, 0.45, 0.94); }
        .proj-card:hover .proj-img { transform: scale(1.04); }

        .proj-body { padding: 20px 22px 22px; flex: 1; display: flex; flex-direction: column; }
        .proj-name {
          font-family: var(--font-display); font-size: 17px; font-weight: 700;
          color: #fff; margin-bottom: 4px; letter-spacing: -0.01em;
        }
        .proj-tagline {
          font-family: var(--font-body); font-size: 13px;
          color: #00ffb4; margin-bottom: 10px; font-weight: 500;
        }
        .proj-desc {
          font-family: var(--font-body); font-size: 14px;
          color: rgba(255,255,255,0.5); line-height: 1.65; margin-bottom: 14px; flex: 1;
        }
        .proj-tags { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 16px; }
        .proj-tag {
          font-family: var(--font-body); font-size: 12px; font-weight: 500;
          color: rgba(255,255,255,0.65);
          background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
          border-radius: 5px; padding: 2px 8px;
        }
        .proj-links { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
        .proj-link {
          display: inline-flex; align-items: center; gap: 5px;
          padding: 7px 13px; border-radius: 7px;
          font-family: var(--font-body); font-size: 12px;
          text-decoration: none;
          transition: background 180ms ease, transform 180ms ease, box-shadow 180ms ease;
          white-space: nowrap; will-change: transform;
        }
        .proj-link--primary { background: #00ffb4; color: #040d18; font-weight: 600; }
        .proj-link--primary:hover {
          background: #00e6a0;
          transform: translateY(-1px);
          box-shadow: 0 4px 14px rgba(0,255,180,0.3);
        }
        .proj-link--ghost {
          background: none; border: 1px solid rgba(255,255,255,0.15);
          color: rgba(255,255,255,0.75); font-weight: 500;
        }
        .proj-link--ghost:hover {
          border-color: rgba(0,255,180,0.3);
          background: rgba(0,255,180,0.05); color: #fff;
          transform: translateY(-1px);
        }
        .proj-more {
          margin-top: 32px; text-align: center;
          font-family: var(--font-body); font-size: 13px; color: rgba(255,255,255,0.3);
        }

        @media (max-width: 860px) {
          .proj-section  { padding: 72px 28px; }
          .proj-img-wrap { height: 180px; }
        }
        @media (max-width: 600px) {
          .proj-section  { padding: 56px 16px 64px; }
          .proj-grid     { grid-template-columns: 1fr; gap: 16px; }
          .proj-img-wrap { height: 190px; }
          .proj-name     { font-size: 16px; }
          .proj-desc     { font-size: 13.5px; }
          .proj-link     { padding: 8px 13px; font-size: 12px; }
        }
        @media (max-width: 360px) {
          .proj-links { flex-direction: column; }
          .proj-link  { width: 100%; justify-content: center; }
        }
      `}</style>
    </section>
  );
}
