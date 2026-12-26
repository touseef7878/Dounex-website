import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <Image src="/logo.jpeg" alt="Duonex" width={34} height={34}
              style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
          </div>
          <span className="footer-name">Duonex</span>
          <span className="footer-tagline">Software Solutions</span>
        </div>

        <span className="footer-copy-text">Built by engineers, for engineers</span>

        <span className="footer-copy-text">
          © {new Date().getFullYear()} Duonex
        </span>
      </div>

      <style>{`
        .footer {
          background: #040d18;
          border-top: 1px solid rgba(0,255,180,0.1);
          padding: 24px 40px;
        }
        .footer-inner {
          max-width: 1160px; margin: 0 auto;
          display: flex; align-items: center;
          justify-content: space-between;
          flex-wrap: wrap; gap: 14px;
        }
        .footer-brand {
          display: flex; align-items: center; gap: 10px;
        }
        .footer-logo {
          width: 32px; height: 32px; border-radius: 50%; overflow: hidden;
          border: 1px solid rgba(0,255,180,0.2); flex-shrink: 0;
        }
        .footer-name {
          font-family: var(--font-display); font-size: 15px; font-weight: 700;
          color: #fff; letter-spacing: -0.02em;
        }
        .footer-tagline {
          font-family: var(--font-body); font-size: 12px;
          color: rgba(255,255,255,0.3);
        }
        .footer-copy-text {
          font-family: var(--font-body); font-size: 13px;
          color: rgba(255,255,255,0.3);
        }

        /* Mobile — stack everything centered */
        @media (max-width: 560px) {
          .footer { padding: 20px 16px 28px; }
          .footer-inner {
            flex-direction: column; align-items: center;
            text-align: center; gap: 10px;
          }
          .footer-brand { flex-direction: column; gap: 6px; }
          .footer-tagline { display: none; }
        }
      `}</style>
    </footer>
  );
}
