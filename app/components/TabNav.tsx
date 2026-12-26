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
      {/* Floating navbar wrapper */}
      <div style={{
        position: 'fixed', top: 12, left: 0, right: 0,
        zIndex: 200,
        display: 'flex', justifyContent: 'center',
        padding: '0 16px',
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
            height: 56,
            borderRadius: 16,
            background: scrolled ? 'rgba(4,13,24,0.95)' : 'rgba(4,13,24,0.80)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(0,255,180,0.14)',
            boxShadow: scrolled
              ? '0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,255,180,0.08)'
              : '0 2px 16px rgba(0,0,0,0.3)',
            transition: 'box-shadow 250ms, background 250ms',
            display: 'flex', alignItems: 'center',
            padding: '0 16px',
            gap: 8,
          }}
        >
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
              display: 'flex', alignItems: 'center', gap: 9,
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '4px 0', marginRight: 'auto', flexShrink: 0,
              minHeight: 44,
            }}
          >
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              overflow: 'hidden', flexShrink: 0,
              border: '1px solid rgba(0,255,180,0.2)',
            }}>
              <Image src="/logo.jpeg" alt="Duonex" width={32} height={32}
                style={{ objectFit: 'cover', width: '100%', height: '100%' }} priority />
            </div>
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700,
              color: '#fff', letterSpacing: '-0.02em',
            }}>
              Duonex
            </span>
          </button>

          {/* Desktop nav links */}
          <nav className="desk-nav" style={{
            display: 'flex', alignItems: 'center', gap: 2,
            marginLeft: 'auto',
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
                    padding: '7px 12px',
                    background: 'none', border: 'none',
                    borderRadius: 8, cursor: 'pointer',
                    fontFamily: 'var(--font-body)',
                    fontSize: 14, fontWeight: active ? 600 : 400,
                    color: active ? '#00ffb4' : 'rgba(255,255,255,0.6)',
                    transition: 'background 150ms, color 150ms',
                    whiteSpace: 'nowrap', outline: 'none',
                    minHeight: 36,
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

          {/* Mobile hamburger */}
          <button
            className="mob-btn"
            onClick={() => setMobileOpen(v => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            style={{
              display: 'none', background: 'none', border: 'none',
              cursor: 'pointer', color: 'rgba(255,255,255,0.8)',
              padding: 8, marginLeft: 8,
              borderRadius: 8, minWidth: 44, minHeight: 44,
              alignItems: 'center', justifyContent: 'center',
            }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </motion.header>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            style={{
              position: 'fixed', top: 76, left: 16, right: 16, zIndex: 199,
              background: 'rgba(4,13,24,0.97)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              border: '1px solid rgba(0,255,180,0.15)',
              borderRadius: 16,
              boxShadow: '0 12px 48px rgba(0,0,0,0.6)',
              padding: '8px 0 12px',
              overflow: 'hidden',
            }}
          >
            {navTabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => go(tab.id)}
                style={{
                  display: 'flex', alignItems: 'center',
                  width: '100%',
                  padding: '14px 20px',
                  background: activeTab === tab.id ? 'rgba(0,255,180,0.08)' : 'none',
                  border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font-body)',
                  fontSize: 15, fontWeight: activeTab === tab.id ? 600 : 400,
                  color: activeTab === tab.id ? '#00ffb4' : 'rgba(255,255,255,0.75)',
                  textAlign: 'left',
                  transition: 'background 150ms, color 150ms',
                  minHeight: 48,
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
        @media (max-width: 700px) {
          .desk-nav { display: none !important; }
          .mob-btn  { display: flex !important; }
        }
      `}</style>
    </>
  );
}
