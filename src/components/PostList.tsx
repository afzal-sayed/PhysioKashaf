import Link from 'next/link'

import { Arc } from '@/components/Arc'
import { Media } from '@/components/Media'
import { formatDate } from '@/lib/format'
import { categoryPath } from '@/lib/seo'
import type { Category, Post } from '@/payload-types'

import styles from './PostList.module.css'

/** Article cards, with the newest one leading, and the categories to choose from above them. */
export function PostList({ posts, categories, current }: { posts: Post[]; categories: Category[]; /** Slug of the category being shown. */ current?: string }) {
  if (posts.length === 0) return <p>Articles will appear here.</p>
  return (
    <>
      {categories.length > 0 && (
        <nav aria-label="Article categories" className={`strip ${styles.filters}`}>
          <Link href="/blog" aria-current={current ? undefined : 'page'}>
            All
          </Link>
          {categories.map((c) => (
            <Link key={c.id} href={categoryPath(c.slug)} aria-current={current === c.slug ? 'page' : undefined}>
              {c.title}
            </Link>
          ))}
        </nav>
      )}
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
                  {post.category && typeof post.category === 'object' && ` · ${post.category.title}`}
              </p>
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.excerpt}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
