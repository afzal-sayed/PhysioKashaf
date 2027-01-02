'use client'

import Link from 'next/link'
import { useRef } from 'react'

import { BOOK_HREF } from '@/lib/contact'
import type { MenuLink } from '@/lib/menu'

import { Arc } from './Arc'
import styles from './MobileMenu.module.css'

/** Full-screen phone menu. The browser's own popover opens and closes it, so it works without JavaScript. */
export function MobileMenu({ links, size }: { links: MenuLink[]; /** Set when the links do not fit in the header of a small computer screen. */ size?: string }) {
  const menu = useRef<HTMLElement>(null)
  return (
    <>
      <button type="button" className={styles.open} data-size={size} popoverTarget="site-menu" aria-label="Menu">
        <span aria-hidden="true" />
      </button>
      <nav ref={menu} id="site-menu" popover="auto" aria-label="Site menu" className={`dark ${styles.menu}`} data-size={size}>
        <button type="button" className={styles.close} popoverTarget="site-menu" popoverTargetAction="hide" aria-label="Close menu">
          <span aria-hidden="true" />
        </button>
        <ul>
          {links.map(({ href, label }, i) => (
            <li key={href} style={{ '--i': i } as React.CSSProperties}>
              <Link href={href} onClick={() => menu.current?.hidePopover()}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <Link className="btn" href={BOOK_HREF} onClick={() => menu.current?.hidePopover()}>
          Book an assessment
        </Link>
        <Arc className={styles.arc} ticks={37} value={0.75} />
      </nav>
    </>
  )
}
