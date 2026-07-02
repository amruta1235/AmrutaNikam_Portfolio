import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://portfolio.amruta.dev'),
  title: 'Amruta Nikam | Senior Software Engineer',
  description: 'Senior Software Engineer crafting premium fintech, blockchain, and SaaS products with modern frontend engineering.',
  keywords: ['Amruta Nikam', 'Senior Software Engineer', 'React', 'Next.js', 'TypeScript', 'Fintech', 'Blockchain'],
  openGraph: {
    title: 'Amruta Nikam | Senior Software Engineer',
    description: 'Senior Software Engineer crafting premium fintech, blockchain, and SaaS products with modern frontend engineering.',
    type: 'website',
    url: 'https://portfolio.amruta.dev',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amruta Nikam | Senior Software Engineer',
    description: 'Senior Software Engineer crafting premium fintech, blockchain, and SaaS products with modern frontend engineering.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://portfolio.amruta.dev',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
