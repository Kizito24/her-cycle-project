import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import '@fontsource/argentum-sans/latin-400.css'
import '@fontsource/argentum-sans/latin-500.css'
import '@fontsource/argentum-sans/latin-600.css'
import '@fontsource/argentum-sans/latin-700.css'
import '@fontsource/argentum-sans/latin-800.css'
import '@fontsource/argentum-sans/latin-900.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'Her Cycle Project | Health knowledge for every cycle',
  description:
    'Her Cycle Project makes health knowledge easier to find, understand, and share through community-first education on cycle health, reproductive wellbeing, cancer awareness, and more.',
  generator: 'v0.app',
  openGraph: {
    title: 'Her Cycle Project | Health knowledge for every cycle',
    description:
      'Clear health education, honest conversations, and community learning with Her Cycle Project.',
    type: 'website',
  },
  icons: {
    icon: '/main-icon.png',
    apple: '/main-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#fff9fc',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
