import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SoraSignals · Crypto arbitrage, net of every fee',
  description:
    'SoraSignals scans prices across centralized and decentralized exchanges and shows the spreads that are still profitable after trading, withdrawal and network fees.',
  openGraph: {
    title: 'SoraSignals · Crypto arbitrage, net of every fee',
    description: 'Most price gaps disappear after fees. SoraSignals shows you the ones that don’t.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#070b14' },
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
  ],
}

// Runs before first paint so the saved or system theme applies with no flash.
const themeScript = `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){document.documentElement.classList.add('dark')}})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
