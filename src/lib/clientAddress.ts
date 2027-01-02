import { headers } from 'next/headers.js'

/**
 * The visitor's address, used only to rate-limit (it is hashed before it is stored).
 * Behind a proxy or CDN, make sure the platform sets x-forwarded-for itself.
 */
export async function clientAddress() {
  const h = await headers()
  const forwarded = h.get('x-forwarded-for')?.split(',')[0]?.trim()
  return forwarded || h.get('x-real-ip') || 'unknown'
}
