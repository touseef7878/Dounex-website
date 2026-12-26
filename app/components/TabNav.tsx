'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navTabs } from '@/app/data';

/* Spring for the active pill slide */
const PILL_SPRING = { type: 'spring', stiffness: 380, damping: 30, mass: 0.8 } as const;

export default function TabNav() {
  const [activeTab, setActiveTab]   = useState('');
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const ticking = useRef(false);

  useEffect(() => {
    const sections = navTabs
      .map(t => document.getElementById(t.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActiveTab(e.target.id); }),
      { rootMargin: '-15% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach(s => observer.observe(s));

    /* Throttle scroll handler with rAF */
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        if (window.scrollY < 80) setActiveTab('');
        setScrolled(window.scrollY > 20);
        ticking.current = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => { observer.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <div className="nav-wrap">
        <motion.header
          className="nav-bar"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          data-scrolled={scrolled}
        >
          {/* Logo */}
          <button className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="nav-logo-img">
              <Image src="/logo.jpeg" alt="Duonex" width={32} height={32}
                style={{ objectFit: 'cover', width: '100%', height: '100%' }} priority />
            </div>
            <span className="nav-logo-text">Duonex</span>
          </button>

          {/* Desktop nav */}
          <nav className="desk-nav">
            {navTabs.map(tab => {
              const active = activeTab === tab.id;
              return (
                <button key={tab.id} onClick={() => go(tab.id)} className={`nav-link${active ? ' active' : ''}`}>
                  {tab.label}
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="nav-pill"
                      transition={PILL_SPRING}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile hamburger */}
          <button
            className="mob-btn"
            onClick={() => setMobileOpen(v => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? 'x' : 'menu'}
                initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0,   scale: 1   }}
                exit={{   opacity: 0, rotate:  45, scale: 0.7  }}
                transition={{ duration: 0.15 }}
                style={{ display: 'flex' }}
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </motion.header>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mob-drawer"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0,  scale: 1    }}
            exit={{   opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {navTabs.map((tab, i) => (
              <motion.button
                key={tab.id}
                onClick={() => go(tab.id)}
                className={`mob-item${activeTab === tab.id ? ' active' : ''}`}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0  }}
                transition={{ delay: i * 0.04, duration: 0.18 }}
              >
                {tab.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-wrap {
          position: fixed; top: 12px; left: 0; right: 0;
          z-index: 200;
          display: flex; justify-content: center;
          padding: 0 16px;
          pointer-events: none;
        }
        .nav-bar {
          pointer-events: all;
          width: 100%; max-width: 1100px; height: 56px;
          border-radius: 16px;
          background: rgba(4,13,24,0.80);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(0,255,180,0.14);
          box-shadow: 0 2px 16px rgba(0,0,0,0.3);
          transition: background 300ms ease, box-shadow 300ms ease;
          display: flex; align-items: center;
          padding: 0 18px; gap: 8px;
          will-change: box-shadow;
        }
        .nav-bar[data-scrolled="true"] {
          background: rgba(4,13,24,0.96);
          box-shadow: 0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,255,180,0.08);
        }

        .nav-logo {
          display: flex; align-items: center; gap: 9px;
          background: none; border: none; cursor: pointer;
          padding: 4px 0; margin-right: auto; flex-shrink: 0;
          min-height: 44px;
        }
        .nav-logo-img {
          width: 32px; height: 32px; border-radius: 50%;
          overflow: hidden; flex-shrink: 0;
          border: 1px solid rgba(0,255,180,0.2);
        }
        .nav-logo-text {
          font-family: var(--font-display); font-size: 16px;
          font-weight: 700; color: #fff; letter-spacing: -0.02em;
        }

        .desk-nav {
          display: flex; align-items: center; gap: 2px;
          margin-left: auto;
        }
        .nav-link {
          position: relative;
          padding: 7px 13px; min-height: 36px;
          background: none; border: none;
          border-radius: 8px; cursor: pointer;
          font-family: var(--font-body); font-size: 14px; font-weight: 400;
          color: rgba(255,255,255,0.58);
          transition: color 180ms ease;
          white-space: nowrap; outline: none;
        }
        .nav-link.active { color: #00ffb4; font-weight: 600; }
        .nav-link:hover  { color: rgba(255,255,255,0.9); }
        .nav-pill {
          position: absolute; inset: 0;
          border-radius: 8px;
          background: rgba(0,255,180,0.10);
          z-index: -1;
        }

        .mob-btn {
          display: none;
          background: none; border: none;
          color: rgba(255,255,255,0.8);
          padding: 8px; margin-left: 8px;
          border-radius: 8px;
          min-width: 44px; min-height: 44px;
          align-items: center; justify-content: center;
          transition: background 150ms ease;
        }
        .mob-btn:hover { background: rgba(255,255,255,0.07); }

        .mob-drawer {
          position: fixed; top: 76px; left: 16px; right: 16px; z-index: 199;
          background: rgba(4,13,24,0.97);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(0,255,180,0.15);
          border-radius: 16px;
          box-shadow: 0 12px 48px rgba(0,0,0,0.6);
          padding: 8px 0 12px;
          overflow: hidden;
        }
        .mob-item {
          display: flex; align-items: center;
          width: 100%; padding: 14px 20px; min-height: 48px;
          background: none; border: none; cursor: pointer;
          font-family: var(--font-body); font-size: 15px; font-weight: 400;
          color: rgba(255,255,255,0.72); text-align: left;
          transition: background 150ms ease, color 150ms ease;
        }
        .mob-item.active { color: #00ffb4; font-weight: 600; background: rgba(0,255,180,0.07); }
        .mob-item:hover  { background: rgba(255,255,255,0.05); color: #fff; }

        @media (max-width: 700px) {
          .desk-nav { display: none !important; }
          .mob-btn  { display: flex !important; }
        }
      `}</style>
    </>
  );
}
