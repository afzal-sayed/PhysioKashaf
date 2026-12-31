'use client'

import { useEffect, useRef } from 'react'

import { Arc } from './Arc'

import styles from './ThankYou.module.css'

/** Opens for every new answer. The same message stays in the form after it closes. */
export function ThankYou({ answer, onClose }: { answer: object; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal()
  }, [answer])
  const close = () => dialog.current?.close()

  return (
    <dialog
      ref={dialog}
      className={styles.popup}
      onClose={onClose}
      aria-labelledby="thanks-title"
      aria-describedby="thanks-text"
      // The panel fills the dialog, so a click on the dialog itself is a click outside.
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className={styles.panel}>
        <Arc className={styles.arc} value={1} />
        <h2 id="thanks-title">Thank you</h2>
        <p id="thanks-text">We have your enquiry and will contact you soon to arrange a time.</p>
        <button type="button" className="btn" onClick={close}>
          Done
        </button>
      </div>
    </dialog>
  )
}
