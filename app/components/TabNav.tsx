'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navTabs } from '@/app/data';

export default function TabNav() {
  const [activeTab, setActiveTab]   = useState('');
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = navTabs
      .map(t => document.getElementById(t.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveTab(entry.target.id);
        });
      },
      { rootMargin: '-15% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach(s => observer.observe(s));

    const onScroll = () => {
      if (window.scrollY < 80) setActiveTab('');
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      {/* ── Floating glass navbar ── */}
      <div style={{
        position: 'fixed', top: 16, left: 0, right: 0,
        zIndex: 200,
        display: 'flex', justifyContent: 'center',
        padding: '0 24px',
        pointerEvents: 'none',
      }}>
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          style={{
            pointerEvents: 'all',
            width: '100%',
            maxWidth: 1100,
            height: 58,
            borderRadius: 16,
            background: scrolled
              ? 'rgba(4,13,24,0.92)'
              : 'rgba(4,13,24,0.75)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(0,255,180,0.14)',
            boxShadow: scrolled
              ? '0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,255,180,0.08)'
              : '0 2px 16px rgba(0,0,0,0.3)',
            transition: 'box-shadow 250ms, background 250ms',
            display: 'flex', alignItems: 'center',
            padding: '0 20px',
            gap: 8,
          }}
        >
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              background: 'none', border: 'none', cursor: 'pointer',
              padding: 0, marginRight: 24, flexShrink: 0,
            }}
          >
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              overflow: 'hidden',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
              border: '1px solid rgba(0,255,180,0.2)',
            }}>
              <Image src="/logo.jpeg" alt="Duonex" width={32} height={32}
                style={{ objectFit: 'contain', width: '100%', height: '100%' }} priority />
            </div>
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700,
              color: '#ffffff', letterSpacing: '-0.02em',
            }}>
              Duonex
            </span>
          </button>

          {/* Nav links — centered */}
          <nav className="desk-nav" style={{
            display: 'flex', alignItems: 'center', gap: 2,
            flex: 1, justifyContent: 'center',
          }}>
            {navTabs.map(tab => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => go(tab.id)}
                  className="nav-link"
                  style={{
                    position: 'relative',
                    padding: '6px 13px',
                    background: 'none',
                    border: 'none',
                    borderRadius: 8,
                    cursor: 'pointer',
                    fontFamily: 'var(--font-body)',
                    fontSize: 14,
                    fontWeight: active ? 600 : 400,
                    color: active ? '#00ffb4' : 'rgba(255,255,255,0.6)',
                    transition: 'background 150ms, color 150ms',
                    whiteSpace: 'nowrap',
                    outline: 'none',
                  }}
                >
                  {tab.label}
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      style={{
                        position: 'absolute', inset: 0,
                        borderRadius: 8,
                        background: 'rgba(0,255,180,0.10)',
                        zIndex: -1,
                      }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile toggle */}
          <button
            className="mob-btn"
            onClick={() => setMobileOpen(v => !v)}
            style={{
              display: 'none', background: 'none', border: 'none',
              cursor: 'pointer', color: 'rgba(255,255,255,0.7)', padding: 4, marginLeft: 'auto',
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </motion.header>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            style={{
              position: 'fixed', top: 82, left: 24, right: 24, zIndex: 199,
              background: 'rgba(4,13,24,0.95)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(0,255,180,0.15)',
              borderRadius: 14,
              boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
              padding: '8px 0 10px',
              overflow: 'hidden',
            }}
          >
            {navTabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => go(tab.id)}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '11px 20px',
                  background: activeTab === tab.id ? 'rgba(0,255,180,0.08)' : 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-body)',
                  fontSize: 14,
                  fontWeight: activeTab === tab.id ? 600 : 400,
                  color: activeTab === tab.id ? '#00ffb4' : 'rgba(255,255,255,0.65)',
                  textAlign: 'left',
                  transition: 'background 150ms, color 150ms',
                }}
              >
                {tab.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-link:hover { background: rgba(0,255,180,0.07) !important; color: #fff !important; }
        @media (max-width: 820px) {
          .desk-nav { display: none !important; }
          .mob-btn  { display: flex !important; }
        }
      `}</style>
    </>
  );
}
