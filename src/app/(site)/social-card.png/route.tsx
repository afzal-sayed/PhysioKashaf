import { ImageResponse } from 'next/og'

import { getPractice } from '@/lib/content'
import { withCity } from '@/lib/seo'

export const dynamic = 'force-static'

/** The picture shown when a page without its own photo is shared. */
export async function GET() {
  const practice = await getPractice()
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 90,
          color: '#fff',
          background: 'linear-gradient(135deg, #0a2e36, #2f8390)',
        }}
      >
        <div style={{ fontSize: 112, letterSpacing: -4 }}>{practice.name}</div>
        <div style={{ width: 160, height: 8, margin: '30px 0 38px', borderRadius: 4, background: '#8fe0d8' }} />
        <div style={{ fontSize: 48 }}>{withCity('One-to-one physiotherapy', practice.city)}</div>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}
