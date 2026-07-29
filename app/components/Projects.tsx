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
    <section id="projects" ref={ref} style={{ background: '#F8F9FA', padding: '80px 40px' }}>
      <div style={{ maxWidth: 1160, margin: '0 auto' }}>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.35 }}
          style={{ marginBottom: 48 }}
        >
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 600,
            color: 'var(--color-accent)', marginBottom: 10, letterSpacing: '0.02em',
            textTransform: 'uppercase',
          }}>
            Work
          </div>
          <h2 style={{ marginBottom: 10, color: '#111827' }}>Our Projects</h2>
          <p style={{
            fontFamily: 'var(--font-body)', color: '#6B7280',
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
                background: '#fff',
                border: '1px solid #E5E7EB',
                borderRadius: 12, overflow: 'hidden',
                height: '100%', display: 'flex', flexDirection: 'column',
                transition: 'border-color 180ms, box-shadow 180ms',
              }}>
                {/* Screenshot */}
                <div style={{ position: 'relative', height: 200, overflow: 'hidden', background: '#F3F4F6', flexShrink: 0 }}>
                  <Image src={proj.image} alt={proj.name} fill
                    style={{ objectFit: 'cover', transition: 'transform 350ms ease' }}
                    sizes="(max-width:768px) 100vw, 50vw"
                    className="proj-img"
                  />
                </div>

                {/* Body */}
                <div style={{ padding: '20px 22px 20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{
                    fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700,
                    color: '#111827', marginBottom: 4, letterSpacing: '-0.01em',
                  }}>{proj.name}</h3>

                  <p style={{
                    fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--color-accent)',
                    marginBottom: 10, fontWeight: 500,
                  }}>{proj.tagline}</p>

                  <p style={{
                    fontFamily: 'var(--font-body)', fontSize: 14, color: '#6B7280',
                    lineHeight: 1.65, marginBottom: 14, flex: 1,
                  }}>{proj.description}</p>

                  {/* Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 16 }}>
                    {proj.tags.map(tag => (
                      <span key={tag} style={{
                        fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500,
                        color: '#374151', background: '#F3F4F6',
                        border: '1px solid #E5E7EB',
                        borderRadius: 4, padding: '2px 8px',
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
                          background: 'var(--color-primary)', borderRadius: 6,
                          fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500,
                          color: '#fff', textDecoration: 'none',
                          transition: 'opacity 150ms',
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
                          border: '1px solid #D1D5DB', borderRadius: 6,
                          fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500,
                          color: '#374151', textDecoration: 'none',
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
          color: '#9CA3AF',
        }}>
          More projects coming soon
        </p>
      </div>

      <style>{`
        .proj-card:hover {
          border-color: #D1D5DB !important;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08) !important;
        }
        .proj-card:hover .proj-img { transform: scale(1.03); }
        .proj-link:hover { opacity: 0.88 !important; }
        .gh-link:hover   { border-color: #9CA3AF !important; background: #F9FAFB !important; }
        @media(max-width:700px){ .proj-grid { grid-template-columns:1fr !important; } }
      `}</style>
    </section>
  );
}
