import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { getImageProps } from 'next/image';
import './globals.css';

const inter = localFont({
  src: '../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  variable: '--font-inter',
  weight: '100 900',
  display: 'swap',
});

const instrument = localFont({
  src: '../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2',
  variable: '--font-serif',
  weight: '400',
  style: 'italic',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Yukti Media — Creative Agency for Video, Web & Social',
  description: 'Explore short-form video editing, web design, branding and social campaigns by Yukti Media, an independent creative agency based in India.',
  icons: {
    icon: getImageProps({ src: '/favicon/yuktilogo.png', alt: '', width: 32, height: 32 }).props.src,
  },
};

export const viewport: Viewport = { themeColor: '#fcfbf9' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            document.documentElement.classList.toggle('dark', localStorage.getItem('yukti_theme') === 'dark');
          } catch {}
        ` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
