import { Manrope } from 'next/font/google'
import React from 'react'

import { ActionBar } from '@/components/ActionBar'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { getPractice } from '@/lib/content'

import './tokens.css'
import './skip.css'

// One self-hosted variable font file; CSS uses weights 300, 400 and 600.
const manrope = Manrope({ subsets: ['latin'], variable: '--font-body', display: 'swap' })

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0a2e36',
}

export const metadata = {
  description: 'Physiotherapy practice. Placeholder text until the owner supplies real details.',
  title: '[Practice name] Physiotherapy, [City]',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const practice = await getPractice()

  return (
    <html lang="en-IN" className={manrope.variable}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header name={practice.name} />
        <main id="main" tabIndex={-1}>
          {props.children}
        </main>
        <Footer practice={practice} />
        <ActionBar phone={practice.phone} whatsapp={practice.whatsapp} />
      </body>
    </html>
  )
}
