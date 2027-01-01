import { describe, expect, it } from 'vitest'

import { phoneProblem, telHref, whatsappHref } from '@/lib/contact'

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

describe('the message WhatsApp opens with', () => {
  it('is filled in and safely encoded', () => {
    const url = new URL(whatsappHref('98765 43210', 'Hello A & B, is 5% off? #1'))
    expect(url.origin + url.pathname).toBe('https://wa.me/919876543210')
    expect(url.searchParams.get('text')).toBe('Hello A & B, is 5% off? #1')
  })

  it('is left out when there is no number', () => {
    expect(whatsappHref('[WhatsApp number]', 'Hello')).toBe('#contact')
  })
})

describe('numbers typed in the admin', () => {
  it.each(['98765 43210', '098765 43210', '+91 98765 43210', '91 98765 43210', '022 1234 5678', '011 2345 6789', '1800 123 4567', '+44 20 7946 0000', '[Phone number]'])('accepts %s', (n) => {
    expect(phoneProblem(n)).toBeNull()
  })

  it.each(['77152546554', '+91 01234 56789', '9876543', '+91 98765 4321', 'call me', '98765 43210 ext 5', '+123'])('refuses %s', (n) => {
    expect(phoneProblem(n)).toMatch(/10 digits/)
  })

  it('refuses a toll-free number for WhatsApp only', () => {
    expect(phoneProblem('1800 123 4567', { whatsapp: true })).toMatch(/toll-free/i)
  })
})
