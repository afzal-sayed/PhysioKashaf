import { PageShell } from '@/components/PageShell'
import { PostList } from '@/components/PostList'
import { getCategories, getPosts, getPractice } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export async function generateMetadata() {
  const p = await getPractice()
  return pageMetadata({
    practice: p,
    path: '/blog',
    title: 'Blog',
    description: 'Plain-language physiotherapy articles, each with a named author and review date.',
  })
}

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()])
  return (
    <PageShell title="Blog" word="read" crumbs={[{ label: 'Blog' }]} lead="Plain-language articles. General information, not medical advice." wide>
      <PostList posts={posts} categories={categories} />
    </PageShell>
  )
}
