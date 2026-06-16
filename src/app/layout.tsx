import type { Metadata } from 'next'
import '@/styles/globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Reach IC Limited — Global Electronic Component Distributor',
  description: 'Reach IC is a globally trusted independent distributor of electronic components, specializing in sourcing, BOM optimization, and supply chain solutions for automotive, industrial, medical, and consumer electronics.',
  keywords: ['electronic components', 'IC distributor', 'semiconductor sourcing', 'BOM optimization', 'obsolete parts', 'Reach IC', '芯创智联'],
  authors: [{ name: 'Reach IC Limited' }],
  openGraph: {
    title: 'Reach IC Limited — Global Electronic Component Distributor',
    description: 'Your reliable global components partner. ISO 9001 certified, 500+ manufacturer partners, 24-hour BOM quoting.',
    url: 'https://reach-ics.com',
    siteName: 'Reach IC Limited',
    locale: 'en_US',
    type: 'website',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
