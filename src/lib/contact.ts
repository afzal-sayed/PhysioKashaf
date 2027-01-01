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

/** WhatsApp needs the full international number. The message is typed in for the visitor, who can change it before sending. */
export function whatsappHref(number?: string | null, message?: string) {
  const full = international(number)
  if (!full) return '#contact'
  return `https://wa.me/${full}${message ? `?text=${encodeURIComponent(message)}` : ''}`
}

/** The first WhatsApp message. On a service page it names the service. */
export const greeting = (practiceName: string, service?: string) =>
  service
    ? `Hello ${practiceName}, I have a question about: ${service}.`
    : `Hello ${practiceName}, I would like to book an assessment.`

const TOLL_FREE = /^18[06]0\d{6,7}$/

/** Why a number typed in the admin would not work, or null. Placeholders in [brackets] are allowed. */
export function phoneProblem(value: string, { whatsapp = false } = {}): string | null {
  const text = value.trim()
  if (/^\[.*\]$/.test(text)) return null
  const wrong = 'This number would not work. Use 10 digits, or + and the country code.'
  if (!/^\+?[\d\s().-]+$/.test(text)) return wrong

  const d = digits(text)
  if (text.startsWith('+') && !d.startsWith('91')) return d.length >= 8 && d.length <= 15 ? null : wrong
  if (TOLL_FREE.test(d)) return whatsapp ? 'A toll-free number does not work on WhatsApp.' : null
  const national = text.startsWith('+') || (d.length === 12 && d.startsWith('91')) ? d.slice(2) : d.replace(/^0/, '')
  return /^[1-9]\d{9}$/.test(national) ? null : wrong
}
