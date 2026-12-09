import { DM_Sans, Syne } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/layout/CustomCursor';

/* --- Fonts --- */
const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

/* Clash Display — loaded as local font (not on Google Fonts) */
/* Using Syne as display fallback since Clash Display requires manual download */
/* For production, download Clash Display from fontsource and add to public/fonts */

/* Tiro Devanagari — for Hindi script */
/* Note: next/font/google doesn't reliably load Tiro Devanagari, so we use CSS @import fallback */

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#111110',
};

export const metadata = {
  title: {
    default: 'Artist — Creative Agency | Content. Ads. Branding. Websites.',
    template: '%s | Artist — Creative Agency',
  },
  description:
    'Full-service creative agency based in India. Content creation, Meta ads, social media management, branding, website building, and cinematography. We make brands impossible to ignore.',
  keywords: [
    'creative agency',
    'social media agency',
    'content creation',
    'meta ads',
    'branding agency India',
    'website building',
    'social media management',
    'video production',
    'Artist agency',
  ],
  authors: [{ name: 'Artist', url: 'https://artistagency.in' }],
  creator: 'Artist',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://artistagency.in',
    siteName: 'Artist',
    title: 'Artist — We Make Brands Impossible to Ignore.',
    description:
      'Full-service creative agency. Content. Ads. Branding. Websites. All of it.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Artist — Creative Agency',
    description: 'We make brands impossible to ignore.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${syne.variable}`}>
      <head>
        {/* Tiro Devanagari from Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Tiro+Devanagari:wght@400&display=swap"
          rel="stylesheet"
        />
        {/* Use Syne ExtraBold as display font stand-in for Clash Display */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              :root {
                --font-clash: 'Syne', sans-serif;
                --font-tiro: 'Tiro Devanagari', serif;
              }
            `,
          }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <CustomCursor />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
