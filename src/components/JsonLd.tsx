import { jsonLd } from '@/lib/seo'

/** Facts about the page for search engines. Visitors do not see it. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />
}
