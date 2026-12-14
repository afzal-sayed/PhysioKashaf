import { RichText } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Media } from '@/components/Media'
import { PageShell } from '@/components/PageShell'
import { getPost, getPractice } from '@/lib/content'
import { formatDate, pageTitle } from '@/lib/format'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const [post, practice] = await Promise.all([getPost(slug), getPractice()])
  if (!post) return { title: pageTitle('Article not found', practice.name) }
  return { title: pageTitle(post.title, practice.name), description: post.excerpt }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()
  const sources = (post.sources ?? '').split('\n').map((s) => s.trim()).filter(Boolean)

  return (
    <PageShell title={post.title} crumbs={[{ label: 'Blog', href: '/blog' }, { label: post.title }]}>
      <article>
        <p>
          Written by {post.author}
          {post.publishedAt && (
            <>
              {' · Published '}
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            </>
          )}
          {post.reviewedAt && (
            <>
              {' · Last reviewed '}
              <time dateTime={post.reviewedAt}>{formatDate(post.reviewedAt)}</time>
            </>
          )}
        </p>
        <Media resource={post.coverImage} sizes="(min-width: 800px) 600px, 100vw" />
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
        <p role="note">
          <strong>Medical disclaimer:</strong> this article is general information and is not medical advice. It does not
          replace an assessment. Sudden weakness or numbness, or severe pain after a fall, needs a doctor urgently.
        </p>
      </article>
      <p>
        <Link className="btn" href="/#book">
          Book an assessment
        </Link>
      </p>
    </PageShell>
  )
}
