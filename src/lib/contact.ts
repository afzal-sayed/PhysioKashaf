/** Keep digits only. Placeholders such as "[Phone number]" give an empty string. */
export const digits = (value?: string | null) => (value ?? '').replace(/\D/g, '')

/** tel: link, or an in-page fallback while the phone number is still a placeholder. */
export function telHref(phone?: string | null) {
  const d = digits(phone)
  return d.length >= 8 ? `tel:+${d}` : '#contact'
}

export function whatsappHref(number?: string | null) {
  const d = digits(number)
  return d.length >= 8 ? `https://wa.me/${d}` : '#contact'
}
