import { Marquee } from './Marquee'
import styles from './Statement.module.css'

const TEXT = 'Getting you back to the movements your day depends on, with treatment in the clinic and practice at home.'

export function Statement({ topics }: { topics: string[] }) {
  const words = TEXT.split(' ')
  return (
    <section id="band" className={`dark sheet ${styles.band}`}>
      <div className="wrap">
        {/* One plain sentence. Each word only changes brightness as you scroll. */}
        <p data-fx="lit-text">
          {words.map((w, i) => (
            <span key={i} data-fx="lit" style={{ '--at': (i / (words.length - 1)).toFixed(3) } as React.CSSProperties}>
              {i ? ' ' : ''}
              {w}
            </span>
          ))}
        </p>
        <ul className={styles.points}>
          <li>One-to-one sessions</li>
          <li>A written home plan</li>
          <li>Progress you can see</li>
        </ul>
      </div>
      <Marquee items={topics} />
    </section>
  )
}
