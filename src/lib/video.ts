/**
 * Turns an admin-supplied video link into a URL safe to put in an iframe.
 * Only https links are allowed. YouTube links use the no-cookie embed.
 */
export function toEmbedUrl(input: string): string | null {
  let url: URL
  try {
    url = new URL(input)
  } catch {
    return null
  }
  if (url.protocol !== 'https:') return null

  const host = url.hostname.replace(/^www\./, '')
  let id: string | null = null
  if (host === 'youtube.com' || host === 'm.youtube.com') {
    if (url.pathname === '/watch') id = url.searchParams.get('v')
    else if (url.pathname.startsWith('/embed/')) id = url.pathname.split('/')[2] ?? null
  } else if (host === 'youtu.be') {
    id = url.pathname.slice(1) || null
  }
  if (id && /^[\w-]{6,}$/.test(id)) return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`
  if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtu.be') return null
  return url.toString()
}
