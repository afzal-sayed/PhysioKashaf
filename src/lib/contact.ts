/** Every Book button leads here. */
export const BOOK_HREF = '/contact#book'

/** Keep digits only. Placeholders such as "[Phone number]" give an empty string. */
export const digits = (value?: string | null) => (value ?? '').replace(/\D/g, '')

/**
 * The number with its country code, digits only, or null when it has none.
 * Numbers written the Indian way (98765 43210, 098765 43210, 022 1234 5678) get 91 in front;
 * without it, a phone would read the first digits as another country's code.
 */
function international(value?: string | null): string | null {
  const d = digits(value)
  if ((value ?? '').trim().startsWith('+')) return d.length >= 8 ? d : null
  if (d.length === 12 && d.startsWith('91')) return d
  const national = d.replace(/^0/, '')
  // Toll-free numbers (1800, 1860) work only inside India and take no country code.
  return national.length === 10 && !/^18[06]0/.test(national) ? `91${national}` : null
}

/** tel: link, or an in-page fallback while the phone number is still a placeholder. */
export function telHref(phone?: string | null) {
  const full = international(phone)
  if (full) return `tel:+${full}`
  const d = digits(phone)
  return d.length >= 8 ? `tel:${d}` : '#contact'
}

/** WhatsApp needs the full international number. */
export function whatsappHref(number?: string | null) {
  const full = international(number)
  return full ? `https://wa.me/${full}` : '#contact'
}
