import Link from 'next/link'
import type { ReactNode } from 'react'

import { breadcrumbData, type Crumb } from '@/lib/seo'

import { Arc } from './Arc'
import { JsonLd } from './JsonLd'
import styles from './PageShell.module.css'

/**
 * Frame for inner pages: a dark header with a giant drifting word, then the content on a sheet
 * that slides over it, like the home page.
 */
export function PageShell({
  title,
  lead,
  word,
  crumbs = [],
  visual,
  wide = false,
  children,
}: {
  title: string
  lead?: ReactNode
  /** The decorative giant word. Left out, the page title is used. */
  word?: string
  crumbs?: Crumb[]
  /** A picture for the right side of the header. Without one the measuring arc is shown. */
  visual?: ReactNode
  /** Let the content use the full page width (for card and column layouts). */
  wide?: boolean
  children?: ReactNode
}) {
  return (
    <>
      <div className={`dark ${styles.top}`}>
        <span className={`giant ${styles.word}`} data-fx="hero-side" aria-hidden="true">
          {(word ?? title).toLowerCase()}
        </span>
        {!visual && <Arc className={styles.arc} ticks={37} needleFx="page-progress" />}
        <div className={`wrap ${visual ? styles.split : ''}`}>
          <div>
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
            {lead && <div className={styles.lead}>{lead}</div>}
          </div>
          {visual && <div className={styles.visual}>{visual}</div>}
        </div>
      </div>
      <div className={`sheet ${styles.sheet}`}>
        <div className="wrap">
          <div className={wide ? `${styles.body} ${styles.wide}` : styles.body}>{children}</div>
        </div>
      </div>
      {crumbs.length > 0 && <JsonLd data={breadcrumbData(crumbs)} />}
    </>
  )
}
