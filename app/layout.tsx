import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter'
});

export const metadata: Metadata = {
  title: 'AdSpark AI - AI-Powered Ad Creative Generator',
  description: 'Instantly generate and deploy social ads with AI. Create high-performing ad variations from a single product image.',
  keywords: 'AI, advertising, social media, ad creative, Base, blockchain',
  authors: [{ name: 'AdSpark AI Team' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
