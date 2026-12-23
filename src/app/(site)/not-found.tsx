import Link from 'next/link'

import { PageShell } from '@/components/PageShell'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <PageShell title="Page not found" word="off track" lead="We could not find that page. It may have moved or the link may be wrong.">
      <p>
        <Link className="btn" href="/">
          Back to the home page
        </Link>
      </p>
    </PageShell>
  )
}
