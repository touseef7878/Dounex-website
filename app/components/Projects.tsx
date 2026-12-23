'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { GitBranch, ExternalLink, ArrowRight } from 'lucide-react';
import { projects } from '@/app/data';

export default function Projects() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="projects" ref={ref} style={{
      background: '#040d18',
      padding: '88px 40px',
      position: 'relative',
    }}>
      {/* Dot-grid background */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle, rgba(0,255,180,0.06) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }} />

      <div style={{ maxWidth: 1160, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.35 }}
          style={{ marginBottom: 52 }}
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
            Work
          </div>
          <h2 style={{ marginBottom: 12, color: '#fff' }}>Our Projects</h2>
          <p style={{
            fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.45)',
            fontSize: 16, maxWidth: 440, lineHeight: 1.65,
          }}>
            Real systems in production — not mockups, not demos.
          </p>
        </motion.div>

        <div className="proj-grid" style={{
          display: 'grid', gridTemplateColumns: 'repeat(2,1fr)',
          gap: 20, alignItems: 'stretch',
        }}>
          {projects.map((proj, i) => (
            <motion.div key={proj.id}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.35, delay: i * 0.07 }}
              style={{ height: '100%' }}
            >
              <div className="proj-card" style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 14, overflow: 'hidden',
                height: '100%', display: 'flex', flexDirection: 'column',
                transition: 'border-color 200ms, box-shadow 200ms',
              }}>
                {/* Screenshot */}
                <div style={{ position: 'relative', height: 200, overflow: 'hidden', background: 'rgba(255,255,255,0.03)', flexShrink: 0 }}>
                  <Image src={proj.image} alt={proj.name} fill
                    style={{ objectFit: 'cover', transition: 'transform 350ms ease' }}
                    sizes="(max-width:768px) 100vw, 50vw"
                    className="proj-img"
                  />
                </div>

                {/* Body */}
                <div style={{ padding: '20px 22px 22px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{
                    fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700,
                    color: '#fff', marginBottom: 4, letterSpacing: '-0.01em',
                  }}>{proj.name}</h3>

                  <p style={{
                    fontFamily: 'var(--font-body)', fontSize: 13, color: '#00ffb4',
                    marginBottom: 10, fontWeight: 500,
                  }}>{proj.tagline}</p>

                  <p style={{
                    fontFamily: 'var(--font-body)', fontSize: 14,
                    color: 'rgba(255,255,255,0.5)',
                    lineHeight: 1.65, marginBottom: 14, flex: 1,
                  }}>{proj.description}</p>

                  {/* Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 16 }}>
                    {proj.tags.map(tag => (
                      <span key={tag} style={{
                        fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500,
                        color: 'rgba(255,255,255,0.65)',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: 5, padding: '2px 8px',
                      }}>{tag}</span>
                    ))}
                  </div>

                  {/* Links */}
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    {proj.live && (
                      <a href={proj.live} target="_blank" rel="noopener noreferrer"
                        className="proj-link"
                        style={{
                          display: 'inline-flex', alignItems: 'center', gap: 5,
                          padding: '7px 14px',
                          background: '#00ffb4', borderRadius: 7,
                          fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 600,
                          color: '#040d18', textDecoration: 'none',
                          transition: 'background 150ms, transform 150ms',
                        }}>
                        <ExternalLink size={12} /> Live Demo <ArrowRight size={11} />
                      </a>
                    )}
                    {proj.github && (
                      <a href={proj.github} target="_blank" rel="noopener noreferrer"
                        className="gh-link"
                        style={{
                          display: 'inline-flex', alignItems: 'center', gap: 5,
                          padding: '7px 14px',
                          background: 'none',
                          border: '1px solid rgba(255,255,255,0.15)', borderRadius: 7,
                          fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500,
                          color: 'rgba(255,255,255,0.75)', textDecoration: 'none',
                          transition: 'border-color 150ms, background 150ms',
                        }}>
                        <GitBranch size={12} /> GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p style={{
          marginTop: 32, textAlign: 'center',
          fontFamily: 'var(--font-body)', fontSize: 13,
          color: 'rgba(255,255,255,0.3)',
        }}>
          More projects coming soon
        </p>
      </div>

      <style>{`
        .proj-card:hover {
          border-color: rgba(0,255,180,0.2) !important;
          box-shadow: 0 4px 28px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,255,180,0.1) !important;
        }
        .proj-card:hover .proj-img { transform: scale(1.04); }
        .proj-link:hover { background: #00e6a0 !important; transform: translateY(-1px) !important; }
        .gh-link:hover   { border-color: rgba(0,255,180,0.3) !important; background: rgba(0,255,180,0.05) !important; color: #fff !important; }
        @media(max-width:700px){ .proj-grid { grid-template-columns:1fr !important; } #projects { padding: 60px 20px !important; } }
      `}</style>
    </section>
  );
}
