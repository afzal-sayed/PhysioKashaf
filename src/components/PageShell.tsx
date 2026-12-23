import Link from 'next/link'
import type { ReactNode } from 'react'

import styles from './PageShell.module.css'

type Crumb = { label: string; href?: string }

/** Common frame for inner pages: breadcrumb, one h1, optional lead text. */
export function PageShell({
  title,
  lead,
  crumbs = [],
  wide = false,
  children,
}: {
  title: string
  lead?: string
  crumbs?: Crumb[]
  /** Let the content use the full page width (for the portfolio layout). */
  wide?: boolean
  children?: ReactNode
}) {
  return (
    <div className={`wrap ${styles.page}`}>
      <nav aria-label="Breadcrumb" className={styles.crumbs}>
        <ol>
          <li>
            <Link href="/">Home</Link>
          </li>
          {crumbs.map((c) => (
            <li key={c.label}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
          ))}
        </ol>
      </nav>
      <h1 className={styles.title}>{title}</h1>
      {lead && <p className={styles.lead}>{lead}</p>}
      <div className={wide ? `${styles.body} ${styles.wide}` : styles.body}>{children}</div>
    </div>
  )
}
