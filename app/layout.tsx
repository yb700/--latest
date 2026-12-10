import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'
import { GoatCounter } from '@/components/analytics/goat-counter'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { Toaster } from '@/components/ui/toaster'
import { getProfile } from '@/lib/auth-server'
import { CANONICAL_PRODUCTION_ORIGIN } from '@/lib/site-url'
import { SITE_SHARE_DESCRIPTION, SITE_SHARE_IMAGE } from '@/lib/site-copy'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-poppins',
})

const description = SITE_SHARE_DESCRIPTION

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_PRODUCTION_ORIGIN),
  verification: {
    google: 'IrmBQ8OQcaYQ1BtC-Pq4aLGP7sYZnvEY8vCTPR9F1_k',
  },
  title: 'ClearCut Law | Commentary on UK deals, finance, competition and sport',
  description,
  keywords: ['UK deals', 'legal commentary', 'mergers and acquisitions', 'banking and finance', 'competition and regulation', 'sports deals'],
  authors: [{ name: 'Younas Ficel' }],
  creator: 'Younas Ficel',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: CANONICAL_PRODUCTION_ORIGIN,
    title: 'ClearCut Law | Commentary on UK deals, finance, competition and sport',
    description,
    siteName: 'ClearCut Law',
    images: [SITE_SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ClearCut Law | Commentary on UK deals, finance, competition and sport',
    description,
    images: [SITE_SHARE_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: './',
  },
  icons: {
    icon: [
      { url: '/brand/clearcut-law-icon-black-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/brand/clearcut-law-icon-black-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/brand/favicon-black-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/brand/apple-touch-icon-black-180.png', sizes: '180x180', type: 'image/png' }],
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getProfile()

  return (
    <html lang="en" className={`${poppins.variable} scroll-smooth`}>
      <body className={`${poppins.className} font-sans`}>
        <div className="flex min-h-screen flex-col">
          <SiteHeader user={user} />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
        <Toaster />
        <script
          data-goatcounter="https://clearcutlaw.goatcounter.com/count"
          async
          src="https://gc.zgo.at/count.js"
        />
        <GoatCounter />
      </body>
    </html>
  )
}