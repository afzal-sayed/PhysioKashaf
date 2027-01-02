import Link from 'next/link'

import styles from './MoreLinks.module.css'

type Item = { href: string; label: string; /** A photo that follows the cursor. */ preview?: string }

/** A heading and a list of large links to further pages. */
export function MoreLinks({ id, title, items }: { id: string; title: string; items: Item[] }) {
  if (items.length === 0) return null
  return (
    <section className={styles.more} aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ul>
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} data-preview={i.preview}>
              <span>{i.label}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
