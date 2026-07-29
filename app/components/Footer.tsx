import Image from 'next/image';

export default function Footer() {
  return (
    <footer style={{
      background: '#F8F9FA',
      borderTop: '1px solid #E5E7EB',
      padding: '28px 40px',
    }}>
      <div style={{
        maxWidth: 1160, margin: '0 auto',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 16,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: '50%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Image src="/logo.png" alt="Duonex" width={34} height={34} style={{ objectFit: 'contain', width: '100%', height: '100%' }} />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, color: '#111827', letterSpacing: '-0.02em' }}>
            Duonex
          </span>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: '#9CA3AF', marginLeft: 2 }}>
            Software Solutions
          </span>
        </div>

        <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#9CA3AF' }}>
          Built by engineers, for engineers
        </span>

        <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#9CA3AF' }}>
          © {new Date().getFullYear()} Duonex Software Solutions
        </span>
      </div>
    </footer>
  );
}
