import Link from 'next/link'

import type { SocialPost } from '@/payload-types'

import styles from './FollowUs.module.css'
import { toRailPosts } from './home/railVideos'
import { VideoRail } from './home/VideoRail'

type Profile = { label: string; href: string }

/** Buttons to the practice's own profiles. */
export function Profiles({ profiles }: { profiles: Profile[] }) {
  if (profiles.length === 0) return null
  return (
    <p className={styles.profiles}>
      {profiles.map(({ label, href }) => (
        <a key={label} className="btn" href={href} rel="me noopener">
          {label}
        </a>
      ))}
    </p>
  )
}

/** The latest social posts on the home page. Nothing loads from the other site until a visitor presses a card. */
export function FollowUs({ posts, profiles, more }: { posts: SocialPost[]; profiles: Profile[]; /** Whether to link to the page with all posts. */ more: boolean }) {
  return (
    <section aria-labelledby="follow-title">
      <h2 id="follow-title">Follow us</h2>
      <Profiles profiles={profiles} />
      {posts.length > 0 && <VideoRail videos={toRailPosts(posts)} />}
      {more && (
        <Link className={styles.more} href="/social">
          See all posts
        </Link>
      )}
    </section>
  )
}
