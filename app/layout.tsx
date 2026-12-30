import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';
import { ThemeProvider } from '@/context/ThemeContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloatingButton } from '@/components/layout/WhatsAppFloatingButton';
import { localBusinessJsonLd, SITE_NAME, SITE_OG_IMAGE, SITE_URL } from '@/lib/site';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Software Development Company in Bangalore`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Thinkable Innovations is a Bangalore-based software development and digital solutions company offering custom software, web and mobile apps, AI solutions, ERP, cloud hosting, SEO, digital marketing and institutional printing services.',
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Software Development Company in Bangalore`,
    description:
      'Custom software, web & mobile apps, AI solutions, ERP, cloud hosting, SEO and digital marketing from Bangalore.',
    images: [SITE_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} — Software Development Company in Bangalore`,
    description:
      'Custom software, web & mobile apps, AI, ERP, cloud hosting, SEO & digital marketing — Thinkable Innovations, Bangalore.',
    images: [SITE_OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
};

const themeInitScript = `(function(){try{var key='thinkable_theme';var saved=localStorage.getItem(key);var mq=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;var isDark=saved==='dark'||(saved!=='light'&&mq&&mq.matches);var root=document.documentElement;root.classList.toggle('dark',isDark);root.style.colorScheme=isDark?'dark':'light';var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!reduce){root.classList.add('motion-ready');window.setTimeout(function(){if(!window.__motionHydrated)root.classList.remove('motion-ready');},2500);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body
        id="top"
        className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} flex min-h-screen flex-col bg-background font-sans text-foreground antialiased`}
      >
        <ThemeProvider>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1 pt-16 lg:pt-20">
            {children}
          </main>
          <Footer />
          <WhatsAppFloatingButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
