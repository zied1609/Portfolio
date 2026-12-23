import type { Metadata } from 'next'
import { Onest } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/lib/theme'
import { I18nProvider } from '@/lib/i18n'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { assetPath } from '@/lib/assetPath'

const onest = Onest({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-onest',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Zied Belghith (ZX) — Senior Product Designer & Design Engineer (AI)',
  description:
    'ZX · Zied Experience — Design that ships. 17 years across 3 continents designing Web, Mobile, SaaS, API Design Systems, and Branding. Based in Montréal, QC.',
  icons: {
    icon: [
      {
        url: assetPath('/favicon-light-32.png'),
        sizes: '32x32',
        type: 'image/png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: assetPath('/favicon-light-64.png'),
        sizes: '64x64',
        type: 'image/png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: assetPath('/favicon-light-192.png'),
        sizes: '192x192',
        type: 'image/png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: assetPath('/favicon-dark-32.png'),
        sizes: '32x32',
        type: 'image/png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: assetPath('/favicon-dark-64.png'),
        sizes: '64x64',
        type: 'image/png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: assetPath('/favicon-dark-192.png'),
        sizes: '192x192',
        type: 'image/png',
        media: '(prefers-color-scheme: dark)',
      },
    ],
    shortcut: [assetPath('/favicon-dark-32.png')],
    apple: [{ url: assetPath('/apple-touch-icon.png'), sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Zied Belghith (ZX) — Senior Product Designer & Design Engineer (AI)',
    description:
      'ZX · Zied Experience — Web, Mobile, SaaS, Design Systems & Branding. Prototype-first design engineering cutting dev time by up to 60%.',
    type: 'website',
  },
}

const themeInitScript = `
(function() {
  try {
    var t = localStorage.getItem('zb-theme');
    var root = document.documentElement;
    if (t === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    var l = localStorage.getItem('zb-lang');
    if (l === 'fr' || l === 'en') {
      root.lang = l;
    }
  } catch (e) {}
})();
`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={onest.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider>
          <I18nProvider>
            <div className="flex min-h-screen flex-col">
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </div>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
