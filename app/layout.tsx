import type { Metadata } from 'next';
import './globals.css';
import ThemeProvider from '@/app/components/ThemeProvider';

export const metadata: Metadata = {
  title: 'Duonex — ML, Full-Stack & FYP Experts',
  description:
    'A 2-person software studio specialising in ML pipelines, full-stack development, UI/UX design, and FYP guidance. We ship real, working systems.',
  keywords: ['ML engineering', 'full-stack development', 'FYP guidance', 'software studio', 'Pakistan'],
  icons: {
    icon: '/logo.jpeg',
    apple: '/logo.jpeg',
  },
  openGraph: {
    title: 'Duonex Software Solutions',
    description: 'Two engineers building ML pipelines, full-stack products, and interfaces people enjoy using.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Outfit = --font-display, Rubik = --font-body (matches theme.css) */}
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Rubik:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
