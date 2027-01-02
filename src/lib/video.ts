const YOUTUBE = ['youtube.com', 'm.youtube.com', 'youtu.be']

/** The video's id in any kind of YouTube link: watch, share, Short, live or embed. */
function youtubeId(host: string, url: URL) {
  const [first, second] = url.pathname.split('/').filter(Boolean)
  const id = host === 'youtu.be' ? first : first === 'watch' ? url.searchParams.get('v') : ['embed', 'shorts', 'live'].includes(first) ? second : null
  return id && /^[\w-]{6,}$/.test(id) ? id : null
}

/**
 * Turns an admin-supplied video link into a URL safe to put in an iframe, or null when it cannot be played.
 * Only https links are allowed. YouTube links use the no-cookie embed. An Instagram reel or post uses
 * Instagram's own player, which needs the post to be public.
 */
export function toEmbedUrl(input: string): string | null {
  let url: URL
  try {
    url = new URL(input.trim())
  } catch {
    return null
  }
  if (url.protocol !== 'https:') return null

  const host = url.hostname.replace(/^www\./, '')
  if (YOUTUBE.includes(host)) {
    const id = youtubeId(host, url)
    return id && `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`
  }
  if (host === 'instagram.com') {
    // With or without the account's name in front.
    const post = url.pathname.match(/^(?:\/[\w.]+)?\/(p|reels?|tv)\/([\w-]+)\/?$/)
    return post && `https://www.instagram.com/${post[1].startsWith('reel') ? 'reel' : 'p'}/${post[2]}/embed/`
  }
  return url.toString()
}
