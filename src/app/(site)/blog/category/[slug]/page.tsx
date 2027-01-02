import { notFound } from 'next/navigation'

import { PageShell } from '@/components/PageShell'
import { PostList } from '@/components/PostList'
import { getCategories, getPosts, getPractice } from '@/lib/content'
import { pageTitle } from '@/lib/format'
import { categoryPath, pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

const find = async (slug: string) => (await getCategories()).find((c) => c.slug === slug)

export async function generateMetadata({ params }: Props) {
  const [category, practice] = await Promise.all([find((await params).slug), getPractice()])
  if (!category) return { title: pageTitle('Category not found', practice.name) }
  return pageMetadata({
    practice,
    path: categoryPath(category.slug),
    title: `Articles: ${category.title}`,
    description: `Plain-language physiotherapy articles from ${practice.name} about: ${category.title}.`,
  })
}

/** A category without published articles does not exist for visitors. */
export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const category = await find(slug)
  if (!category) notFound()
  const [posts, categories] = await Promise.all([getPosts(), getCategories()])
  return (
    <PageShell title={category.title} word="read" crumbs={[{ label: 'Blog', href: '/blog' }, { label: category.title }]} lead="Plain-language articles. General information, not medical advice." wide>
      <PostList posts={posts.filter((p) => typeof p.category === 'object' && p.category?.id === category.id)} categories={categories} current={slug} />
    </PageShell>
  )
}
