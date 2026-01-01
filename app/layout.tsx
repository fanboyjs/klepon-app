import type { Metadata } from 'next';
import { Geist, Geist_Mono, Spline_Sans } from 'next/font/google';
import './globals.css';
import Footer from './components/layouts/footer';
import Navbar from './components/layouts/Navbar';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

// 1. Configure the Spline Sans font
const splineSans = Spline_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-spline', // This defines a CSS variable we'll use in Tailwind
});

export const metadata = {
  title: 'Toko Klepon Malang',
  description: 'Authentic Taste of Malang',
};

const FloatingButton = () => (
  <div className="fixed bottom-6 right-6 z-40">
    <button className="flex items-center gap-3 rounded-full bg-primary py-3 px-6 text-text-main shadow-lg shadow-primary/40 transition-transform hover:-translate-y-1 hover:shadow-xl active:scale-95">
      <span className="material-symbols-outlined text-[24px]">
        chat
      </span>
      <span className="font-bold">Order via WhatsApp</span>
    </button>
  </div>
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="light"
      style={{ colorScheme: 'light' }}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        />
      </head>

      <body
        className={`${splineSans.variable} font-sans antialiased`}>
        <Navbar />
        {children}
        <FloatingButton />
        <Footer />
      </body>
    </html>
  );
}
