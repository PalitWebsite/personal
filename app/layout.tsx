import type {Metadata} from 'next';
import { Inter, Outfit, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-display' });
const playfair = Playfair_Display({ subsets: ['latin'], style: ['italic', 'normal'], variable: '--font-serif' });

export const metadata: Metadata = {
  title: 'Palit | Top Digital Growth Strategist & AI SEO Consultant',
  description: 'Helping ambitious brands dominate Google, AI search, digital attention, and business growth through SEO, authority-building, storytelling, and growth systems.',
  openGraph: {
    title: 'Palit | Top Digital Growth Strategist',
    description: 'Engineering digital dominance through AI-first SEO and growth systems.',
    url: 'https://ais-pre-2zqgq7wp2xy6z6ams2wu46-779488170990.asia-southeast1.run.app',
    siteName: 'Palit Consulting',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Palit | Digital Growth Strategist',
    description: 'Engineering digital dominance through AI-first SEO.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${outfit.variable} ${playfair.variable} scroll-smooth`}>
      <head>
        <link rel="canonical" href="https://ais-pre-2zqgq7wp2xy6z6ams2wu46-779488170990.asia-southeast1.run.app" />
      </head>
      <body className="bg-[#050505] text-[#F9FAF8] font-sans antialiased selection:bg-blue-500/30 selection:text-white overflow-x-hidden" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
