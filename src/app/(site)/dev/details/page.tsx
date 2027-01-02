import { notFound } from 'next/navigation'

import { FollowUs } from '@/components/FollowUs'
import { Fees } from '@/components/Fees'
import { Notice } from '@/components/Notice'
import { Reviews } from '@/components/Reviews'
import type { Review, SocialPost } from '@/payload-types'

const review = (id: number, name: string, text: string, service: string | null) =>
  ({ id, name, text, service: service && { id, title: service }, order: id }) as unknown as Review

const post = (id: number, title: string, url: string) => ({ id, title, url, image: null }) as unknown as SocialPost

// Test fixture for the closure notice, the fees and the reviews. Not available in production.
// A real page has one notice at most; ?late shows the second case that is visible.
export default async function DetailsFixture({ searchParams }: { searchParams: Promise<{ late?: string }> }) {
  if (process.env.NODE_ENV === 'production') notFound()

  const late = (await searchParams).late !== undefined
  const past = '2020-01-01T12:00:00.000Z'
  const future = '2999-01-01T12:00:00.000Z'
  return (
    <>
      {late ? (
        <Notice notice={{ text: 'Started after the page was built', from: past }} atBuild={false} />
      ) : (
        <Notice notice={{ text: 'Current notice: closed for a long holiday weekend, and open again on Monday morning', from: past, until: future }} atBuild />
      )}
      <Notice notice={{ text: 'Ended, but built while it was showing', until: past }} atBuild />
      <Notice notice={{ text: 'Not started', from: future }} atBuild={false} />
      <div className="wrap" style={{ paddingBlock: 24 }}>
        <h1>Details fixture</h1>
        <Fees
          fees={[
            { name: 'First visit', price: 1200, details: '45 minutes, with a full assessment and a plan to take home' },
            { name: 'Follow-up', price: 800 },
            { name: 'Short call', price: 0 },
          ]}
          note="Cash and UPI are accepted."
        />
        <Reviews
          title="Sample reviews"
          reviews={[
            review(1, 'Test name A', 'Invented test text that is long enough to wrap over several lines on a small phone, so that the card has to grow.', 'Back and neck pain'),
            review(2, 'Test name B', 'Invented and short.', null),
          ]}
        />
        <FollowUs
          posts={[
            post(1, 'Instagram reel without a photo', 'https://www.instagram.com/reel/AbC_-12345/'),
            post(2, 'YouTube Short without a photo', 'https://www.youtube.com/shorts/abc12345'),
          ]}
          profiles={[{ label: 'Instagram', href: 'https://www.instagram.com/example/' }]}
          more
        />
        <Fees fees={[]} note="This note must not show." />
      </div>
    </>
  )
}
