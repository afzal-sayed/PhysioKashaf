import React from 'react'
import './styles.css'

export const metadata = {
  description: 'Physiotherapy practice. Placeholder text until the owner supplies real details.',
  title: '[Practice name] Physiotherapy, [City]',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en-IN">
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
