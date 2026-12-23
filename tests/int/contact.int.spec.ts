import { describe, expect, it } from 'vitest'

import { telHref, whatsappHref } from '@/lib/contact'

describe('call and WhatsApp links', () => {
  it.each(['98765 43210', '098765-43210', '91 98765 43210', '+91 98765 43210'])('%s opens the Indian number', (n) => {
    expect(telHref(n)).toBe('tel:+919876543210')
    expect(whatsappHref(n)).toBe('https://wa.me/919876543210')
  })

  it('adds the country code to a landline with its area code', () => {
    expect(telHref('022 1234 5678')).toBe('tel:+912212345678')
  })

  it('keeps another country code when it is written with a plus', () => {
    expect(telHref('+44 20 7946 0000')).toBe('tel:+442079460000')
  })

  it('dials a toll-free number as written, and never sends it to WhatsApp', () => {
    expect(telHref('1800 123 4567')).toBe('tel:18001234567')
    expect(whatsappHref('1800 123 4567')).toBe('#contact')
  })

  it.each(['[Phone number]', '', null, undefined])('%s falls back to the contact section', (n) => {
    expect(telHref(n)).toBe('#contact')
    expect(whatsappHref(n)).toBe('#contact')
  })
})
