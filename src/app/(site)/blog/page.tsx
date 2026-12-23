import Link from 'next/link'

import { Arc } from '@/components/Arc'
import { Media } from '@/components/Media'
import { PageShell } from '@/components/PageShell'
import { getPosts, getPractice } from '@/lib/content'
import { formatDate } from '@/lib/format'
import { pageMetadata } from '@/lib/seo'

import styles from './blog.module.css'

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
  const posts = await getPosts()
  return (
    <PageShell title="Blog" word="read" crumbs={[{ label: 'Blog' }]} lead="Plain-language articles. General information, not medical advice." wide>
      {posts.length === 0 ? (
        <p>Articles will appear here.</p>
      ) : (
        <ul className={styles.list}>
          {posts.map((post, i) => (
            <li key={post.id} data-tilt>
              {/* A post without a photo gets the measuring arc, never an empty box. */}
              <div className={styles.cover}>
                {typeof post.coverImage === 'object' && post.coverImage ? (
                  <Media resource={post.coverImage} priority={i === 0} sizes="(min-width: 860px) 50vw, 92vw" />
                ) : (
                  <Arc className={styles.arc} ticks={25} value={0.7} />
                )}
              </div>
              <div className={styles.text}>
                <p className={styles.meta}>
                  {post.publishedAt && <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>} · {post.author}
                </p>
                <h2>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.excerpt}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  )
}
