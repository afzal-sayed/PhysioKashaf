import Link from 'next/link'

import { PageShell } from '@/components/PageShell'
import { getPosts, getPractice } from '@/lib/content'
import { formatDate, pageTitle } from '@/lib/format'

import styles from './blog.module.css'

export async function generateMetadata() {
  const p = await getPractice()
  return { title: pageTitle('Blog', p.name), description: 'Plain-language physiotherapy articles, each with a named author and review date.' }
}

export default async function BlogPage() {
  const posts = await getPosts()
  return (
    <PageShell title="Blog" crumbs={[{ label: 'Blog' }]} lead="Plain-language articles. General information, not medical advice.">
      {posts.length === 0 ? (
        <p>Articles will appear here.</p>
      ) : (
        <ul className={styles.list}>
          {posts.map((post) => (
            <li key={post.id}>
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className={styles.meta}>
                {post.publishedAt && <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>} · {post.author}
              </p>
              <p>{post.excerpt}</p>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  )
}
