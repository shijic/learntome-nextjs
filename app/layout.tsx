import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Manrope } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/context/AppContext';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-display-next',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body-next',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Learntome — Learn anything. Teach anywhere. Earn everywhere.',
  description: 'The modern learning marketplace where you take world-class courses, launch your own classroom, and get paid instantly. Backed by Stripe.',
};

export const viewport: Viewport = {
  themeColor: '#FF6B1A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${manrope.variable}`}>
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
