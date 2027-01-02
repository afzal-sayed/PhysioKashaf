import { RichText } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Media } from '@/components/Media'
import { JsonLd } from '@/components/JsonLd'
import { MoreLinks } from '@/components/MoreLinks'
import { PageShell } from '@/components/PageShell'
import { BOOK_HREF } from '@/lib/contact'
import { getPost, getPosts, getPractice } from '@/lib/content'
import { formatDate, pageTitle } from '@/lib/format'
import { relatedPosts } from '@/lib/related'
import { articleData, contentPath, pageMetadata } from '@/lib/seo'

import styles from './post.module.css'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const [post, practice] = await Promise.all([getPost(slug), getPractice()])
  if (!post) return { title: pageTitle('Article not found', practice.name) }
  return pageMetadata({
    practice,
    path: contentPath('blog', post.slug),
    title: post.title,
    description: post.excerpt,
    seo: post.seo,
    image: post.coverImage,
    article: post,
  })
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const [post, practice] = await Promise.all([getPost(slug), getPractice()])
  if (!post) notFound()
  const related = relatedPosts(post, await getPosts())
  const service = post.service && typeof post.service === 'object' ? post.service : null
  const sources = (post.sources ?? '').split('\n').map((s) => s.trim()).filter(Boolean)

  return (
    <PageShell
      title={post.title}
      word="article"
      crumbs={[{ label: 'Blog', href: '/blog' }, { label: 'Article', name: post.title }]}
      lead={post.excerpt}
      visual={post.coverImage && <Media resource={post.coverImage} priority sizes="(min-width: 860px) 45vw, 92vw" />}
    >
      <article className={styles.article}>
        <p className={styles.byline}>
          <span>Written by {post.author}</span>
          {post.publishedAt && (
            <span>
              Published <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            </span>
          )}
          {post.reviewedAt && (
            <span>
              Last reviewed <time dateTime={post.reviewedAt}>{formatDate(post.reviewedAt)}</time>
            </span>
          )}
        </p>
        {post.body && <RichText data={post.body} />}
        {sources.length > 0 && (
          <>
            <h2>Sources</h2>
            <ul>
              {sources.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </>
        )}
        <p role="note" className={styles.note}>
          <strong>Medical disclaimer:</strong> this article is general information and is not medical advice. It does not
          replace an assessment. Sudden weakness or numbness, or severe pain after a fall, needs a doctor urgently.
        </p>
      </article>
      <p>
        <Link className="btn" href={BOOK_HREF}>
          Book an assessment
        </Link>
      </p>
      <MoreLinks id="service-title" title="How we treat this" items={service ? [{ href: contentPath('services', service.slug), label: service.title }] : []} />
      <MoreLinks id="related-title" title="Related articles" items={related.map((p) => ({ href: contentPath('blog', p.slug), label: p.title }))} />
      <JsonLd data={articleData(post, practice)} />
    </PageShell>
  )
}
