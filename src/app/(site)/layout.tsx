import { Manrope } from 'next/font/google'
import React from 'react'

import { ActionBar } from '@/components/ActionBar'
import { CountVisit } from '@/components/CountVisit'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Notice } from '@/components/Notice'
import { PointerEffects } from '@/components/motion/PointerEffects'
import { MotionScript } from '@/components/motion/MotionScript'
import { MotionProvider } from '@/components/motion/MotionProvider'
import { getMenu, getPractice } from '@/lib/content'
import { noticeShows } from '@/lib/notice'
import { siteUrl } from '@/lib/seo'

import './tokens.css'
import './skip.css'
import './motion.css'
import './scroll.css'

// Pages are rebuilt at least hourly, so a notice comes and goes on its dates without anyone publishing.
export const revalidate = 3600

// One self-hosted variable font file; CSS uses weights 300, 400 and 600.
const manrope = Manrope({ subsets: ['latin'], variable: '--font-body', display: 'swap' })

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0a2e36',
}

export async function generateMetadata() {
  const practice = await getPractice()
  return {
    metadataBase: new URL(siteUrl()),
    title: `${practice.name} Physiotherapy, ${practice.city}`,
    description: `${practice.name}: one-to-one physiotherapy in ${practice.city}.`,
  }
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const [practice, menu] = await Promise.all([getPractice(), getMenu()])

  return (
    <html lang="en-IN" className={manrope.variable} data-motion="on" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <MotionScript />
        <noscript>
          {/* Without JavaScript every accordion answer is shown. */}
          <style>{`[data-acc-panel]{grid-template-rows:1fr!important}[data-acc-panel]>div{visibility:visible!important}[data-acc-panel] [class*="inner"]{opacity:1!important}`}</style>
        </noscript>
      </head>
      <body>
        <MotionProvider>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {practice.notice?.text?.trim() && <Notice notice={practice.notice} atBuild={noticeShows(practice.notice)} />}
        <Header name={practice.name} links={menu} />
        <main id="main" tabIndex={-1}>
          {props.children}
        </main>
        <Footer practice={practice} links={menu} />
        <ActionBar phone={practice.phone} whatsapp={practice.whatsapp} name={practice.name} />
        <PointerEffects />
        <CountVisit />
        </MotionProvider>
      </body>
    </html>
  )
}
