import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import '../styles/globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Portfolio | Minimalist High-Contrast',
  description: 'A minimalist, high-contrast, and accessible personal portfolio built with Next.js, Three.js, and Framer Motion.',
  metadataBase: new URL('https://portfolio-next.example.com'),
  openGraph: {
    title: 'Portfolio | Minimalist High-Contrast',
    description: 'A minimalist, high-contrast, and accessible personal portfolio.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
