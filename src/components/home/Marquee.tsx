import styles from './Marquee.module.css'

/**
 * A strip of topics that slides past. It also drifts with the scroll, so it seems to speed up
 * as you move. The second copy only fills the loop and is hidden from screen readers.
 */
export function Marquee({ items }: { items: string[] }) {
  if (items.length === 0) return null
  const filled = items.length < 5 ? [...items, ...items] : items
  const row = (copy: boolean) => (
    <ul aria-hidden={copy || undefined}>
      {filled.map((t, i) => (
        <li key={i} aria-hidden={i >= items.length || undefined}>
          {t}
        </li>
      ))}
    </ul>
  )
  return (
    <div className={styles.strip} data-marquee>
      <div className={styles.track} data-fx="side">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
