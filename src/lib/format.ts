const date = new Intl.DateTimeFormat('en-IN', { dateStyle: 'long', timeZone: 'UTC' })

export function formatDate(value?: string | null) {
  if (!value) return ''
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? '' : date.format(d)
}

const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

export const formatRupees = (price: number) => (price === 0 ? 'Free' : rupees.format(price))

export const pageTitle = (title: string, practiceName: string) => `${title} | ${practiceName}`

export const mapsHref = (address?: string | null) =>
  address && !address.startsWith('[')
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
    : 'https://www.google.com/maps'
