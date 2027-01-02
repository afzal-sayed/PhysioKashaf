'use client'

import Link from 'next/link'
import { useActionState, useEffect, useRef, useSyncExternalStore } from 'react'

import { reviewAction } from '@/app/(site)/actions/review'
import type { ReviewResult } from '@/lib/review'
import { MAX_REVIEW, reviewValues } from '@/lib/reviewSchema'

import styles from './EnquiryForm.module.css'
import { ThankYou } from './ThankYou'

/** A lost connection must not take the page down: keep the text and say what to do. */
async function sendSafely(previous: ReviewResult | null, data: FormData): Promise<ReviewResult> {
  try {
    return await reviewAction(previous, data)
  } catch {
    return {
      ok: false,
      errors: { form: 'We could not send your review. Please check your connection and try again.' },
      values: reviewValues(Object.fromEntries([...data].map(([k, v]) => [k, String(v)]))),
    }
  }
}

const THANKS = 'We will read it before it appears on the website.'

export function ReviewForm({ practiceName, services }: { practiceName: string; services: { id: number; title: string }[] }) {
  // The plain server action is what works without JavaScript; the safe wrapper takes over after that.
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )
  const [state, formAction, pending] = useActionState(ready ? sendSafely : reviewAction, null)
  const form = useRef<HTMLFormElement>(null)
  const status = useRef<HTMLParagraphElement>(null)
  const alert = useRef<HTMLParagraphElement>(null)
  const sent = state?.ok === true
  const errors: Record<string, string> = state && !state.ok ? state.errors : {}
  const values = state && !state.ok ? state.values : undefined

  // Show the answer: the message at the top, or the first field with a problem.
  useEffect(() => {
    if (!state) return
    if (state.ok) return status.current?.scrollIntoView({ block: 'center' })
    if (state.errors.form) return alert.current?.scrollIntoView({ block: 'center' })
    const first = ['name', 'text', 'consent'].find((k) => state.errors[k])
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
  }, [state])

  const key = values ? JSON.stringify(values) : sent ? 'sent' : 'new'
  const problem = (field: string) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `rev-${field}-err` : undefined,
  })
  const message = (field: string) =>
    errors[field] && (
      <p id={`rev-${field}-err`} className={styles.error}>
        {errors[field]}
      </p>
    )

  return (
    <>
      <form ref={form} action={formAction} className={styles.form} noValidate>
        <p ref={status} role="status" tabIndex={-1} className={styles.status}>
          {sent && `Thank you for your review. ${THANKS}`}
        </p>
        {errors.form && (
          <p ref={alert} role="alert" className={styles.formError}>
            {errors.form}
          </p>
        )}
        <div className={styles.field} key={`n-${key}`}>
          <label htmlFor="rev-name">Name to show</label>
          <input id="rev-name" name="name" type="text" autoComplete="given-name" required maxLength={60} defaultValue={values?.name} {...problem('name')} />
          <p className={styles.hint}>A first name and initial is enough, for example Asha K.</p>
          {message('name')}
        </div>
        {services.length > 0 && (
          <div className={styles.field} key={`s-${key}`}>
            <label htmlFor="rev-service">What did we help you with? (optional)</label>
            <select id="rev-service" name="service" defaultValue={values?.service ?? ''}>
              <option value="">I would rather not say</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
            <p className={styles.hint}>If you choose one, it is shown with your review.</p>
          </div>
        )}
        <div className={styles.field} key={`t-${key}`}>
          <label htmlFor="rev-text">Your review</label>
          <textarea id="rev-text" name="text" rows={5} required maxLength={MAX_REVIEW} defaultValue={values?.text} {...problem('text')} />
          <p className={styles.hint}>Anyone can read a published review, so leave out medical details you want to keep private.</p>
          {message('text')}
        </div>
        {/* Honeypot: people never see it; bots fill it. */}
        <div className={styles.trap} aria-hidden="true">
          <label>
            Leave this empty
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <div className={styles.consent} key={`c-${key}`}>
          <input id="rev-consent" name="consent" type="checkbox" required defaultChecked={values?.consent ?? false} {...problem('consent')} />
          <label htmlFor="rev-consent">
            I am 18 or older and was treated at {practiceName}. I agree that my words, the name above and the service I chose may be published on this website.
          </label>
        </div>
        {message('consent')}
        <p className={styles.hint}>
          You can ask us to remove your review at any time. Read our <Link href="/privacy">privacy page</Link>.
        </p>
        <button type="submit" className="btn" disabled={pending}>
          {pending ? 'Sending…' : 'Send review'}
        </button>
      </form>
      {sent && <ThankYou answer={state} text={THANKS} onClose={() => status.current?.focus({ preventScroll: true })} />}
    </>
  )
}
