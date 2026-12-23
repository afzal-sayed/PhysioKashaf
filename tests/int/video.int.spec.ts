import { describe, expect, it } from 'vitest'

import { toEmbedUrl } from '@/lib/video'

describe('toEmbedUrl', () => {
  it('turns YouTube watch and short links into privacy-friendly embeds', () => {
    expect(toEmbedUrl('https://www.youtube.com/watch?v=abc123')).toBe('https://www.youtube-nocookie.com/embed/abc123?autoplay=1&rel=0')
    expect(toEmbedUrl('https://youtu.be/abc123')).toBe('https://www.youtube-nocookie.com/embed/abc123?autoplay=1&rel=0')
  })
  it('keeps other https links as they are', () => {
    expect(toEmbedUrl('https://example.com/v/1')).toBe('https://example.com/v/1')
  })
  it('refuses links that are not https', () => {
    expect(toEmbedUrl('http://example.com/v')).toBeNull()
    expect(toEmbedUrl('javascript:alert(1)')).toBeNull()
    expect(toEmbedUrl('not a url')).toBeNull()
  })
})
