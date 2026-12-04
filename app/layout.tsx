import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Plus_Jakarta_Sans } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', weight: ['600', '700', '800'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://www.yaylo.app'),
  title: {
    default: 'Yaylo - Men’s Social App | Discover, Connect, and Chat with Men Nearby',
    template: '%s | Yaylo - Men’s Social App',
  },
  description:
    'Yaylo - Men’s Social App by OrbitApps Technologies LLP. Discover, connect, and chat with men nearby through location-based discovery, real-time messaging, and verified profiles.',
  applicationName: 'Yaylo - Men’s Social App',
  authors: [{ name: 'OrbitApps Technologies LLP' }],
  publisher: 'OrbitApps Technologies LLP',
  robots: { index: true, follow: true },
  icons: {
    icon: '/images/yaylo-logo.png',
    apple: '/images/yaylo-logo.png',
  },
  verification: {
    other: {
      'facebook-domain-verification': 'm6idwhu0ikdd6j942utufauc48c105',
    },
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0B0D17',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${jakarta.variable}`}>
      <body className="flex min-h-dvh flex-col antialiased">
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
