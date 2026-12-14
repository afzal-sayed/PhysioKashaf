'use client'

import { useState, useSyncExternalStore, type ReactNode } from 'react'

import styles from './Accordion.module.css'

export type AccordionItem = { id: string; title: string; content: ReactNode }

type Props = {
  items: AccordionItem[]
  defaultOpenId?: string
}

/**
 * One item open at a time. Built from buttons and regions (not <details>) so it animates the
 * same way on iPhone and Android. A tap on the open item closes it; the last tap always wins.
 * Without JavaScript the layout's <noscript> style shows every answer.
 */
export function Accordion({ items, defaultOpenId }: Props) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null)
  // False on the server and during hydration, true afterwards. `inert` is added only once
  // React has taken over, so the page never depends on it before then.
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )

  return (
    <div className={styles.accordion}>
      {items.map((item) => {
        const open = openId === item.id
        const buttonId = `acc-btn-${item.id}`
        const panelId = `acc-panel-${item.id}`
        return (
          <div key={item.id} className={styles.item}>
            <h3 className={styles.heading}>
              <button
                id={buttonId}
                type="button"
                className={styles.button}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId((current) => (current === item.id ? null : item.id))}
              >
                <span className={styles.title}>{item.title}</span>
                <span className={styles.icon} aria-hidden="true" />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={styles.panel}
              data-acc-panel={item.id}
              data-open={open}
              inert={ready && !open}
            >
              <div className={styles.clip}>
                <div className={styles.inner}>{item.content}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
