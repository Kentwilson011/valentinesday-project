import type { Metadata } from 'next'
import { Great_Vibes, Lora } from 'next/font/google'

import './globals.css'

const greatVibes = Great_Vibes({ 
  weight: '400', 
  subsets: ['latin'],
  variable: '--font-great-vibes',
})

const lora = Lora({ 
  subsets: ['latin'],
  variable: '--font-lora',
})

export const metadata: Metadata = {
  title: 'Sealed With A Kiss',
  description: 'A special Valentine message just for you',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${greatVibes.variable} ${lora.variable} font-serif antialiased`}>{children}</body>
    </html>
  )
}
