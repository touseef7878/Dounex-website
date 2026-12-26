'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, MessageSquare, MapPin, Clock, ArrowUpRight, Copy, Check } from 'lucide-react';

const EMAIL = 'touseefurrehman5554@gmail.com';
const WA    = 'https://wa.me/923476992071';

export default function Contact() {
  const EASE_OUT = [0.22, 1, 0.36, 1] as const;
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" ref={ref} className="contact-section">
      <div aria-hidden="true" className="contact-dotgrid" />
      <div aria-hidden="true" className="contact-glow" />

      <div className="contact-container">
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="contact-heading-wrap"
        >
          <div className="contact-eyebrow">
            <span className="contact-eyebrow-dot" />
            <span>Get in touch</span>
          </div>

          <h2 className="contact-heading">
            Let&apos;s build<br />
            <em className="contact-heading-em">something real.</em>
          </h2>

          <p className="contact-sub">
            Got a project, FYP, or idea? We&apos;re open to freelance, contracts,
            and collaborations — if it&apos;s interesting, we want to hear about it.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="contact-grid">
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.38, delay: 0.1 }}
            className="contact-left"
          >
            {/* Email copy card */}
            <button onClick={copyEmail} className="email-card">
              <div className="email-card-top">
                <div className="email-card-label">
                  <Mail size={13} color="rgba(255,255,255,0.35)" />
                  <span>Email me</span>
                </div>
                <div className="email-card-icon">
                  {copied ? <Check size={13} color="#00ffb4" /> : <Copy size={13} color="rgba(255,255,255,0.35)" />}
                </div>
              </div>
              <div className="email-card-address">{EMAIL}</div>
              <div className="email-card-hint">
                {copied ? '✓ Copied to clipboard' : 'Tap to copy'}
              </div>
            </button>

            {/* Info chips */}
            <div className="contact-chips">
              {[
                { icon: MapPin, label: 'Based in',       value: 'Pakistan · Remote-friendly' },
                { icon: Clock,  label: 'Replies within', value: '24 hours, most days'        },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="contact-chip">
                  <Icon size={14} color="rgba(255,255,255,0.3)" />
                  <div>
                    <div className="chip-label">{label}</div>
                    <div className="chip-value">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Available pill */}
            <div className="contact-pill">
              <span className="contact-pill-dot" />
              <span>Currently taking on new projects</span>
            </div>
          </motion.div>

          {/* RIGHT — CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.18 }}
          >
            <div className="contact-cta-card">
              <div aria-hidden="true" className="cta-glow-top" />
              <div aria-hidden="true" className="cta-glow-bottom" />

              <div className="cta-card-label">Start a conversation</div>
              <div className="cta-card-heading">
                Send a<br />message <ArrowUpRight size={26} className="cta-heading-icon" />
              </div>
              <p className="cta-card-body">
                For FYP requests, WhatsApp is faster.
                For dev projects, email works great too.
              </p>

              <div className="cta-card-btns">
                <a href={`mailto:${EMAIL}`} className="cta-btn cta-btn--ghost">
                  <Mail size={16} /> Email
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="cta-btn cta-btn--teal">
                  <MessageSquare size={16} /> WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .contact-section {
          background: #040d18;
          padding: 88px 40px 100px;
          position: relative; overflow: hidden;
        }
        .contact-dotgrid {
          position: absolute; inset: 0; pointer-events: none;
          background-image: radial-gradient(circle, rgba(0,255,180,0.055) 1px, transparent 1px);
          background-size: 36px 36px;
        }
        .contact-glow {
          position: absolute; top: -120px; left: 50%; transform: translateX(-50%);
          width: 600px; height: 300px; border-radius: 50%;
          background: radial-gradient(ellipse, rgba(0,255,180,0.07) 0%, transparent 70%);
          pointer-events: none;
        }
        .contact-container {
          max-width: 1100px; margin: 0 auto;
          position: relative; z-index: 1;
        }

        /* Headline */
        .contact-heading-wrap { margin-bottom: 52px; }
        .contact-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          margin-bottom: 20px;
          background: rgba(0,255,180,0.08);
          border: 1px solid rgba(0,255,180,0.2);
          border-radius: 100px; padding: 5px 16px;
        }
        .contact-eyebrow-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #00ffb4; flex-shrink: 0;
          animation: pulse-dot 2.5s ease-in-out infinite;
          box-shadow: 0 0 8px rgba(0,255,180,0.6);
        }
        .contact-eyebrow span:last-child {
          font-family: var(--font-body); font-size: 11px; font-weight: 700;
          color: #00ffb4; letter-spacing: 0.12em; text-transform: uppercase;
        }
        .contact-heading {
          color: #fff; line-height: 1.1; letter-spacing: -0.03em;
          margin-bottom: 16px;
          font-size: clamp(34px, 5vw, 58px); font-weight: 800;
        }
        .contact-heading-em {
          color: #00ffb4; font-style: italic;
          text-shadow: 0 0 24px rgba(0,255,180,0.35);
        }
        .contact-sub {
          font-family: var(--font-body); font-size: 15px;
          color: rgba(255,255,255,0.45); line-height: 1.7; max-width: 420px;
        }

        /* Grid */
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px; align-items: start;
        }
        .contact-left { display: flex; flex-direction: column; gap: 14px; }

        /* Email card */
        .email-card {
          display: flex; flex-direction: column; align-items: flex-start;
          padding: 22px 20px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 14px; cursor: pointer; text-align: left;
          transition: background 200ms ease, border-color 200ms ease, transform 200ms ease;
          width: 100%; will-change: transform;
        }
        .email-card:hover {
          background: rgba(255,255,255,0.07);
          border-color: rgba(0,255,180,0.2);
          transform: translateY(-1px);
        }
        .email-card-top {
          display: flex; align-items: center; justify-content: space-between;
          width: 100%; margin-bottom: 10px;
        }
        .email-card-label {
          display: flex; align-items: center; gap: 6px;
          font-family: var(--font-body); font-size: 11px; font-weight: 600;
          color: rgba(255,255,255,0.35); letter-spacing: 0.08em; text-transform: uppercase;
        }
        .email-card-icon {
          width: 28px; height: 28px; border-radius: 7px;
          background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .email-card-address {
          font-family: var(--font-body); font-size: 14px; font-weight: 600;
          color: #fff; margin-bottom: 5px; word-break: break-all;
        }
        .email-card-hint {
          font-family: var(--font-body); font-size: 12px;
          color: rgba(255,255,255,0.28);
        }

        /* Info chips */
        .contact-chips { display: flex; flex-direction: column; gap: 8px; }
        .contact-chip {
          display: flex; align-items: center; gap: 12px;
          padding: 13px 16px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 10px;
        }
        .chip-label {
          font-family: var(--font-body); font-size: 10px; font-weight: 600;
          color: rgba(255,255,255,0.3); text-transform: uppercase;
          letter-spacing: 0.08em; margin-bottom: 2px;
        }
        .chip-value {
          font-family: var(--font-body); font-size: 14px;
          color: rgba(255,255,255,0.8); font-weight: 500;
        }

        /* Available pill */
        .contact-pill {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 8px 14px;
          background: rgba(0,255,180,0.07);
          border: 1px solid rgba(0,255,180,0.2);
          border-radius: 100px; width: fit-content;
          font-family: var(--font-body); font-size: 13px; font-weight: 500;
          color: rgba(255,255,255,0.80);
        }
        .contact-pill-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #00ffb4; flex-shrink: 0;
          animation: pulse-dot 2.5s ease-in-out infinite;
          box-shadow: 0 0 8px rgba(0,255,180,0.5);
        }

        /* CTA card */
        .contact-cta-card {
          background: rgba(0,255,180,0.07);
          border: 1px solid rgba(0,255,180,0.2);
          border-radius: 16px; padding: 32px 28px;
          position: relative; overflow: hidden;
          display: flex; flex-direction: column; height: 100%;
        }
        .cta-glow-top {
          position: absolute; top: -60px; right: -60px;
          width: 200px; height: 200px; border-radius: 50%;
          background: radial-gradient(circle, rgba(0,255,180,0.12) 0%, transparent 70%);
          pointer-events: none;
        }
        .cta-glow-bottom {
          position: absolute; bottom: -50px; left: -50px;
          width: 150px; height: 150px; border-radius: 50%;
          background: radial-gradient(circle, rgba(0,255,180,0.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .cta-card-label {
          font-family: var(--font-body); font-size: 11px; font-weight: 700;
          color: #00ffb4; letter-spacing: 0.12em;
          text-transform: uppercase; margin-bottom: 14px;
          position: relative;
        }
        .cta-card-heading {
          font-family: var(--font-display);
          font-size: clamp(26px, 3vw, 38px);
          font-weight: 800; color: #fff; line-height: 1.15;
          margin-bottom: 12px; letter-spacing: -0.02em; position: relative;
        }
        .cta-heading-icon {
          display: inline; vertical-align: middle; color: #00ffb4;
        }
        .cta-card-body {
          font-family: var(--font-body); font-size: 14px;
          color: rgba(255,255,255,0.5); line-height: 1.65;
          margin-bottom: 24px; position: relative;
        }
        .cta-card-btns {
          display: flex; flex-direction: column;
          gap: 10px; position: relative; margin-top: auto;
        }
        .cta-btn {
          display: flex; align-items: center; justify-content: center; gap: 8px;
          padding: 10px 16px; border-radius: 9px;
          font-family: var(--font-body); font-size: 13px; font-weight: 500;
          text-decoration: none;
          transition: background 180ms ease, transform 180ms ease, box-shadow 180ms ease;
          min-height: 42px; will-change: transform;
        }
        .cta-btn--ghost {
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.12);
          color: #fff;
        }
        .cta-btn--ghost:hover {
          background: rgba(255,255,255,0.1);
          border-color: rgba(255,255,255,0.2);
          transform: translateY(-1px);
        }
        .cta-btn--teal {
          background: #00ffb4; border: 1px solid #00ffb4;
          color: #040d18; font-weight: 600;
          box-shadow: 0 0 18px rgba(0,255,180,0.28);
        }
        .cta-btn--teal:hover {
          background: #00e6a0;
          transform: translateY(-2px);
          box-shadow: 0 4px 22px rgba(0,255,180,0.4);
        }
        .cta-btn--teal:active,
        .cta-btn--ghost:active { transform: translateY(0); }

        /* Tablet */
        @media (max-width: 860px) {
          .contact-section { padding: 72px 28px 80px; }
          .contact-heading { font-size: clamp(30px, 5vw, 48px); }
        }
        /* Mobile */
        @media (max-width: 640px) {
          .contact-section { padding: 56px 16px 72px; }
          .contact-grid    { grid-template-columns: 1fr; }
          .contact-heading { font-size: clamp(28px, 8vw, 40px); }
          .contact-sub     { font-size: 14px; }
          .email-card-address { font-size: 13px; }
          .cta-card-label  { font-size: 11px; }
          .contact-cta-card { padding: 24px 20px; height: auto; }
          .cta-card-btns   { flex-direction: row; }
          .cta-btn         { flex: 1; font-size: 13px; padding: 10px 14px; }
        }
        @media (max-width: 380px) {
          .cta-card-btns { flex-direction: column; }
          .cta-btn       { width: 100%; }
          .contact-pill  { font-size: 12px; }
        }
      `}</style>
    </section>
  );
}
