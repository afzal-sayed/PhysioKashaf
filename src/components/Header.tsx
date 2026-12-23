import Link from 'next/link'

import { Arc } from '@/components/Arc'
import { MobileMenu } from '@/components/MobileMenu'
import { MotionToggle } from '@/components/motion/MotionToggle'

import styles from './Header.module.css'

const links: [string, string][] = [
  ['/#services', 'Services'],
  ['/about', 'About'],
  ['/blog', 'Blog'],
  ['/media', 'Videos'],
  ['/contact', 'Contact'],
]

export function Header({ name }: { name: string }) {
  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.row}`}>
        <Link className={styles.brand} href="/">
          <Arc className={styles.mark} ticks={7} needleFx="page-progress" />
          <span>{name}</span>
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          {links.map(([href, label]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <MotionToggle />
        <MobileMenu links={links} />
      </div>
    </header>
  )
}
