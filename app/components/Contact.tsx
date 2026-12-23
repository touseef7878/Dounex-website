'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, MessageSquare, MapPin, Clock, ArrowUpRight, Copy, Check } from 'lucide-react';

const EMAIL = 'touseefurrehman5554@gmail.com';
const WA    = 'https://wa.me/923476992071';

export default function Contact() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        background: '#040d18',
        padding: '88px 40px 100px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Dot-grid background */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle, rgba(0,255,180,0.055) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }} />

      {/* Top teal glow */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: -120, left: '50%', transform: 'translateX(-50%)',
        width: 600, height: 300, borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(0,255,180,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* ── Top: eyebrow + headline + sub ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: 56 }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            marginBottom: 20,
            background: 'rgba(0,255,180,0.08)',
            border: '1px solid rgba(0,255,180,0.2)',
            borderRadius: 100, padding: '5px 16px',
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: '#00ffb4', flexShrink: 0,
              animation: 'pulse-dot 2.5s ease-in-out infinite',
              boxShadow: '0 0 8px rgba(0,255,180,0.6)',
            }} />
            <span style={{
              fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 700,
              color: '#00ffb4', letterSpacing: '0.12em', textTransform: 'uppercase',
            }}>
              Get in touch
            </span>
          </div>

          <h2 style={{
            color: '#fff', lineHeight: 1.1,
            letterSpacing: '-0.03em', marginBottom: 16,
            fontSize: 'clamp(36px, 5vw, 58px)', fontWeight: 800,
          }}>
            Let&apos;s build<br />
            <em style={{ color: '#00ffb4', fontStyle: 'italic', textShadow: '0 0 24px rgba(0,255,180,0.35)' }}>
              something real.
            </em>
          </h2>

          <p style={{
            fontFamily: 'var(--font-body)', fontSize: 15,
            color: 'rgba(255,255,255,0.45)', lineHeight: 1.7,
            maxWidth: 420,
          }}>
            Got a project, FYP, or idea? We&apos;re open to freelance, contracts,
            and collaborations — if it&apos;s interesting, we want to hear about it.
          </p>
        </motion.div>

        {/* ── Main grid ── */}
        <div className="contact-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 20,
          alignItems: 'start',
        }}>

          {/* LEFT: email card + info chips */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.38, delay: 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
          >
            {/* Email card */}
            <button
              onClick={copyEmail}
              className="email-card"
              style={{
                display: 'flex', flexDirection: 'column',
                alignItems: 'flex-start',
                padding: '24px 22px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.09)',
                borderRadius: 14,
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'background 150ms, border-color 150ms',
                width: '100%',
              }}
            >
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                width: '100%', marginBottom: 12,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Mail size={13} color="rgba(255,255,255,0.35)" />
                  <span style={{
                    fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600,
                    color: 'rgba(255,255,255,0.35)', letterSpacing: '0.08em', textTransform: 'uppercase',
                  }}>Email me</span>
                </div>
                <div style={{
                  width: 30, height: 30, borderRadius: 8,
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {copied
                    ? <Check size={13} color="#00ffb4" />
                    : <Copy size={13} color="rgba(255,255,255,0.35)" />
                  }
                </div>
              </div>
              <div style={{
                fontFamily: 'var(--font-body)', fontSize: 15, fontWeight: 600,
                color: '#fff', marginBottom: 6, wordBreak: 'break-all',
              }}>
                {EMAIL}
              </div>
              <div style={{
                fontFamily: 'var(--font-body)', fontSize: 12,
                color: 'rgba(255,255,255,0.28)',
              }}>
                {copied ? '✓ Copied to clipboard' : 'Click anywhere on this card to copy'}
              </div>
            </button>

            {/* Info chips */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { icon: MapPin, label: 'Based in',       value: 'Pakistan · Remote-friendly' },
                { icon: Clock,  label: 'Replies within', value: '24 hours, most days'        },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '14px 16px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 10,
                }}>
                  <Icon size={14} color="rgba(255,255,255,0.3)" />
                  <div>
                    <div style={{
                      fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 600,
                      color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase',
                      letterSpacing: '0.08em', marginBottom: 2,
                    }}>{label}</div>
                    <div style={{
                      fontFamily: 'var(--font-body)', fontSize: 14,
                      color: 'rgba(255,255,255,0.8)', fontWeight: 500,
                    }}>{value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Available pill */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '8px 14px',
              background: 'rgba(0,255,180,0.07)',
              border: '1px solid rgba(0,255,180,0.2)',
              borderRadius: 100, width: 'fit-content',
            }}>
              <span style={{
                width: 7, height: 7, borderRadius: '50%',
                background: '#00ffb4',
                animation: 'pulse-dot 2.5s ease-in-out infinite',
                flexShrink: 0,
                boxShadow: '0 0 8px rgba(0,255,180,0.5)',
              }} />
              <span style={{
                fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500,
                color: 'rgba(255,255,255,0.80)',
              }}>
                Currently taking on new projects
              </span>
            </div>
          </motion.div>

          {/* RIGHT: teal CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.38, delay: 0.18 }}
          >
            <div style={{
              background: 'rgba(0,255,180,0.07)',
              border: '1px solid rgba(0,255,180,0.2)',
              borderRadius: 16,
              padding: '32px 28px',
              position: 'relative',
              overflow: 'hidden',
              height: '100%',
              display: 'flex', flexDirection: 'column',
            }}>
              {/* Decorative glow circles */}
              <div aria-hidden="true" style={{
                position: 'absolute', top: -60, right: -60,
                width: 200, height: 200, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(0,255,180,0.12) 0%, transparent 70%)',
                pointerEvents: 'none',
              }} />
              <div aria-hidden="true" style={{
                position: 'absolute', bottom: -50, left: -50,
                width: 150, height: 150, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(0,255,180,0.08) 0%, transparent 70%)',
                pointerEvents: 'none',
              }} />

              {/* Label */}
              <div style={{
                fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 700,
                color: '#00ffb4', letterSpacing: '0.12em',
                textTransform: 'uppercase', marginBottom: 16, position: 'relative',
              }}>
                Start a conversation
              </div>

              {/* Headline */}
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,3vw,38px)',
                fontWeight: 800, color: '#fff', lineHeight: 1.15,
                marginBottom: 12, letterSpacing: '-0.02em', position: 'relative',
              }}>
                Send a<br />message <ArrowUpRight size={28} style={{ display: 'inline', verticalAlign: 'middle', color: '#00ffb4' }} />
              </div>

              <p style={{
                fontFamily: 'var(--font-body)', fontSize: 14,
                color: 'rgba(255,255,255,0.5)', lineHeight: 1.65,
                marginBottom: 28, position: 'relative', maxWidth: 300,
              }}>
                For FYP requests, WhatsApp is faster.
                For dev projects, email works great too.
              </p>

              {/* Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, position: 'relative', marginTop: 'auto' }}>
                <a
                  href={`mailto:${EMAIL}`}
                  className="cta-action-btn"
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '13px 18px',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: 10,
                    fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 500,
                    color: '#fff', textDecoration: 'none',
                    transition: 'background 150ms, border-color 150ms',
                  }}
                >
                  <Mail size={16} /> Email
                </a>

                <a
                  href={WA}
                  target="_blank" rel="noopener noreferrer"
                  className="cta-action-btn cta-wa-btn"
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '13px 18px',
                    background: '#00ffb4',
                    border: '1px solid #00ffb4',
                    borderRadius: 10,
                    fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 600,
                    color: '#040d18', textDecoration: 'none',
                    transition: 'background 150ms, transform 150ms',
                    boxShadow: '0 0 20px rgba(0,255,180,0.3)',
                  }}
                >
                  <MessageSquare size={16} /> WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .email-card:hover {
          background: rgba(255,255,255,0.07) !important;
          border-color: rgba(0,255,180,0.2) !important;
        }
        .cta-action-btn:hover {
          background: rgba(255,255,255,0.1) !important;
          border-color: rgba(255,255,255,0.2) !important;
        }
        .cta-wa-btn:hover {
          background: #00e6a0 !important;
          transform: translateY(-1px) !important;
        }
        @media(max-width:700px){
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
          #contact { padding: 64px 20px 80px !important; }
        }
      `}</style>
    </section>
  );
}
