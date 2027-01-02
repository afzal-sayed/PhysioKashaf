import Link from 'next/link'

import { Arc } from '@/components/Arc'
import { MobileMenu } from '@/components/MobileMenu'
import { MotionToggle } from '@/components/motion/MotionToggle'
import type { MenuLink } from '@/lib/menu'

import styles from './Header.module.css'

/** More links than this, or longer names, need a wider screen; until then the menu button stays. */
const FITS = 46

export function Header({ name, links }: { name: string; links: MenuLink[] }) {
  // Each link takes its letters and about three more for the space around it.
  const length = links.reduce((total, l) => total + l.label.length + 3, 0)
  const size = length <= FITS ? undefined : length <= FITS * 1.7 ? 'long' : 'phone-only'
  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.row}`}>
        <Link className={styles.brand} href="/">
          <Arc className={styles.mark} ticks={7} needleFx="page-progress" />
          <span>{name}</span>
        </Link>
        <nav aria-label="Main" className={styles.nav} data-size={size}>
          {links.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <MotionToggle />
        <MobileMenu links={links} size={size} />
      </div>
    </header>
  )
}
