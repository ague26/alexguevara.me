import { Inter, Space_Grotesk, Caveat } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const caveat = Caveat({ subsets: ['latin'], weight: '600', variable: '--font-hand', display: 'swap' });

const description =
  'Full-stack developer in Jersey City building Shopify stores, booking sites and the POS, loyalty, CRM and email integrations behind them. Open to work.';

export const metadata = {
  metadataBase: new URL('https://alexguevara.me'),
  title: 'Alexander Guevara — Full-Stack & Shopify Developer',
  description,
  openGraph: {
    title: 'Alexander Guevara — Full-Stack & Shopify Developer',
    description,
    url: 'https://alexguevara.me',
    siteName: 'Alexander Guevara',
    images: [{ url: '/alex-headshot.jpg', width: 450, height: 450, alt: 'Alexander Guevara' }],
    type: 'website',
  },
  twitter: { card: 'summary', title: 'Alexander Guevara — Full-Stack & Shopify Developer', description },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
