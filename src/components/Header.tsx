import Link from 'next/link'

import { MotionToggle } from '@/components/motion/MotionToggle'

import styles from './Header.module.css'

export function Header({ name }: { name: string }) {
  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.row}`}>
        <Link className={styles.brand} href="/">
          {name}
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          <Link href="/#services">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/media">Videos</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <MotionToggle />
      </div>
    </header>
  )
}
