import Image from 'next/image';

export default function Footer() {
  return (
    <footer style={{
      background: '#040d18',
      borderTop: '1px solid rgba(0,255,180,0.1)',
      padding: '28px 40px',
    }}>
      <div style={{
        maxWidth: 1160, margin: '0 auto',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 16,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: '50%', overflow: 'hidden',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '1px solid rgba(0,255,180,0.2)',
          }}>
            <Image src="/logo.jpeg" alt="Duonex" width={34} height={34}
              style={{ objectFit: 'contain', width: '100%', height: '100%' }} />
          </div>
          <span style={{
            fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700,
            color: '#fff', letterSpacing: '-0.02em',
          }}>
            Duonex
          </span>
          <span style={{
            fontFamily: 'var(--font-body)', fontSize: 12,
            color: 'rgba(255,255,255,0.3)', marginLeft: 2,
          }}>
            Software Solutions
          </span>
        </div>

        <span style={{
          fontFamily: 'var(--font-body)', fontSize: 13,
          color: 'rgba(255,255,255,0.3)',
        }}>
          Built by engineers, for engineers
        </span>

        <span style={{
          fontFamily: 'var(--font-body)', fontSize: 13,
          color: 'rgba(255,255,255,0.3)',
        }}>
          © {new Date().getFullYear()} Duonex Software Solutions
        </span>
      </div>
    </footer>
  );
}
