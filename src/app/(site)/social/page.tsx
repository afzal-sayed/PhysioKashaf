import { Profiles } from '@/components/FollowUs'
import { toRailPosts } from '@/components/home/railVideos'
import { VideoRail } from '@/components/home/VideoRail'
import { PageShell } from '@/components/PageShell'
import { getPractice, getSocialPosts } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'
import { socialLinks } from '@/lib/social'

export async function generateMetadata() {
  const practice = await getPractice()
  return pageMetadata({
    practice,
    path: '/social',
    title: 'Follow us',
    description: `Posts and short videos from ${practice.name} on Instagram and YouTube.`,
  })
}

export default async function SocialPage() {
  const [practice, posts] = await Promise.all([getPractice(), getSocialPosts()])
  return (
    <PageShell title="Follow us" word="social" crumbs={[{ label: 'Social' }]} lead="Our posts from Instagram and YouTube. Each one loads only when you press it." wide>
      <Profiles profiles={socialLinks(practice)} />
      {posts.length > 0 ? <VideoRail videos={toRailPosts(posts)} eager={3} grid /> : <p>Posts will appear here.</p>}
    </PageShell>
  )
}
