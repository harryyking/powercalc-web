import type { Metadata } from 'next'
import { Geist, Geist_Mono, Domine, DM_Sans } from 'next/font/google'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const _domine = Domine({ subsets: ["latin"], weight: ['400', '700'] });
const _dmSans = DM_Sans({ subsets: ["latin"], weight: ['400', '500', '700'] });

export const metadata: Metadata = {
  title: 'PowerCalc GH - How long will your ECG units last?',
  description: 'Enter your prepaid credit, tap your appliances, and see exactly how long your units will last in seconds.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`font-sans antialiased ${_dmSans.className}`}>
        {children}
      </body>
    </html>
  )
}
