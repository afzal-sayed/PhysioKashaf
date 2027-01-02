import { describe, expect, it } from 'vitest'

import { toEmbedUrl } from '@/lib/video'

describe('toEmbedUrl', () => {
  it('turns YouTube watch and short links into privacy-friendly embeds', () => {
    expect(toEmbedUrl('https://www.youtube.com/watch?v=abc123')).toBe('https://www.youtube-nocookie.com/embed/abc123?autoplay=1&rel=0')
    expect(toEmbedUrl('https://youtu.be/abc123')).toBe('https://www.youtube-nocookie.com/embed/abc123?autoplay=1&rel=0')
  })
  it.each(['https://www.youtube.com/shorts/abc123?si=x', 'https://youtube.com/live/abc123', 'https://youtu.be/abc123?si=x', 'https://m.youtube.com/watch?v=abc123&t=10'])('plays %s on the page', (url) => {
    expect(toEmbedUrl(url)).toBe('https://www.youtube-nocookie.com/embed/abc123?autoplay=1&rel=0')
  })
  it.each([
    ['https://www.instagram.com/reel/AbC_-12345/?igsh=x', 'https://www.instagram.com/reel/AbC_-12345/embed/'],
    ['https://instagram.com/reels/AbC_-12345', 'https://www.instagram.com/reel/AbC_-12345/embed/'],
    ['https://www.instagram.com/clinic.name/reel/AbC_-12345/', 'https://www.instagram.com/reel/AbC_-12345/embed/'],
    ['https://www.instagram.com/p/AbC_-12345/', 'https://www.instagram.com/p/AbC_-12345/embed/'],
  ])('turns the Instagram link %s into its own player', (url, embed) => {
    expect(toEmbedUrl(url)).toBe(embed)
  })
  it.each(['https://www.instagram.com/clinic.name/', 'https://www.instagram.com/', 'https://www.youtube.com/@clinic', 'https://www.youtube.com/playlist?list=abc123'])('refuses %s, which is not one post', (url) => {
    expect(toEmbedUrl(url)).toBeNull()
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
