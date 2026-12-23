import { notFound } from 'next/navigation'

// Any address that matches no other page shows the styled 404 inside the site layout.
export default function Unmatched() {
  notFound()
}
