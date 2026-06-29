import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'NIRANJAN | Where Stories Breathe',
  description: 'A literary collection of gazals, shayari, and stories by Niranjan. Where stories breathe, words wander, and emotions find a voice.',
  openGraph: {
    title: 'NIRANJAN | Where Stories Breathe',
    description: 'A literary collection of gazals, shayari, and stories by Niranjan.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NIRANJAN | Where Stories Breathe',
    description: 'A literary collection of gazals, shayari, and stories by Niranjan.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-ink-950 text-sepia-100 antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
