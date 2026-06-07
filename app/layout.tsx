import type { Metadata } from 'next';
import { Orbitron, Rajdhani, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Providers } from '@/app/providers';

const orbitron = Orbitron({ 
  subsets: ['latin'],
  variable: '--font-orbitron',
});

const rajdhani = Rajdhani({ 
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-rajdhani',
});

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Intek Lankan Solution | Futuristic Design & Printing Services',
  description: 'Experience futuristic design, printing, and tech solutions with Intek Lankan Solution. Order custom designs, templates, and services with cutting-edge technology.',
  keywords: ['design', 'printing', 'services', 'templates', 'customization'],
  authors: [{ name: 'Intek Lankan Solution' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${orbitron.variable} ${rajdhani.variable} ${inter.variable} bg-dark-bg text-white-soft min-h-screen flex flex-col`}
      >
        <Providers>
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
