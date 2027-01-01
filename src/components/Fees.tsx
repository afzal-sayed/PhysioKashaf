import { formatRupees } from '@/lib/format'
import type { Practice } from '@/payload-types'

import styles from './Fees.module.css'

/** The price list. Nothing is drawn until the owner has entered a fee. */
export function Fees({ fees, note }: { fees: Practice['fees']; note?: string | null }) {
  if (!fees?.length) return null
  return (
    <section className={styles.fees} aria-labelledby="fees-title" id="fees">
      <h2 id="fees-title">Fees</h2>
      <dl>
        {fees.map((f) => (
          <div key={f.id ?? f.name}>
            <dt>
              {f.name}
              {f.details && <span>{f.details}</span>}
            </dt>
            <dd>{formatRupees(f.price)}</dd>
          </div>
        ))}
      </dl>
      {note?.trim() && <p>{note}</p>}
    </section>
  )
}
