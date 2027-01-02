'use client'

import Link from 'next/link'
import { useActionState, useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react'

import { enquiryAction } from '@/app/(site)/actions/enquiry'

import { Arc } from './Arc'
import { ThankYou } from './ThankYou'
import { BODY_AREAS, takeArea } from '@/lib/bodyAreas'
import type { EnquiryResult } from '@/lib/enquiry'
import { enquiryValues, parseEnquiry } from '@/lib/enquirySchema'
import { VISIT_DAYS, VISIT_TIMES } from '@/lib/visitTimes'

import styles from './EnquiryForm.module.css'

const toInput = (data: FormData) => Object.fromEntries([...data].map(([k, v]) => [k, String(v)]))

/** A lost connection must not take the page down: keep the text and say what to do. */
async function sendSafely(previous: EnquiryResult | null, data: FormData): Promise<EnquiryResult> {
  try {
    return await enquiryAction(previous, data)
  } catch {
    return {
      ok: false,
      errors: { form: 'We could not send your enquiry. Please check your connection and try again, or call us.' },
      values: enquiryValues(toInput(data)),
    }
  }
}

export function EnquiryForm({ practiceName }: { practiceName: string }) {
  // The plain server action is what works without JavaScript; the safe wrapper takes over after that.
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )
  const [state, formAction, pending] = useActionState(ready ? sendSafely : enquiryAction, null)
  const formRef = useRef<HTMLFormElement>(null)
  // Fields put right since the last try. They count only for the answer they belong to.
  const [corrected, setCorrected] = useState<{ state: EnquiryResult | null; fields: string[] }>({ state: null, fields: [] })
  const fixed = corrected.state === state ? corrected.fields : []
  const errors = state && !state.ok ? Object.fromEntries(Object.entries(state.errors).filter(([k]) => !fixed.includes(k))) : {}
  const values = state && !state.ok ? state.values : undefined
  const sent = state?.ok === true

  // Move focus to the first field with a problem so it is announced.
  useEffect(() => {
    if (!state || state.ok) return
    const first = ['name', 'phone', 'message', 'consent'].find((k) => state.errors[k])
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
  }, [state])

  // The button is at the bottom and the messages about the whole form at the top, off screen on a phone.
  const statusRef = useRef<HTMLParagraphElement>(null)
  const alertRef = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    if (!state) return
    if (state.ok) statusRef.current?.scrollIntoView({ block: 'center' })
    else if (state.errors.form) alertRef.current?.scrollIntoView({ block: 'center' })
  }, [state])

  // A joint chosen on the body map is already filled in.
  const areaField = useRef<HTMLSelectElement>(null)
  useEffect(() => {
    const area = takeArea()
    if (area && areaField.current) areaField.current.value = area
  }, [])

  // The arc follows how many of the four required fields are filled in.
  const [filled, setFilled] = useState(0)
  function track(event: FormEvent<HTMLFormElement>) {
    const data = new FormData(event.currentTarget)
    setFilled(['name', 'phone', 'message', 'consent'].filter((k) => String(data.get(k) ?? '').trim()).length)

    // An error goes as soon as its field is right. New errors wait until the visitor sends the form.
    const field = (event.target as HTMLInputElement).name
    if (!errors[field]) return
    const check = parseEnquiry(toInput(data))
    if (check.ok || !check.errors[field]) setCorrected({ state, fields: [...fixed, field] })
  }
  const done = sent && filled === 0 ? 4 : filled

  const fieldKey = values ? JSON.stringify(values) : sent ? 'sent' : 'new'

  return (
    <>
      <form ref={formRef} action={formAction} className={styles.form} noValidate onInput={track} onReset={() => setFilled(0)}>
        <div className={styles.gauge} data-progress={done} data-busy={pending || undefined} aria-hidden="true">
          <Arc ticks={13} value={done / 4} />
          <span>{sent && filled === 0 ? '✓' : `${done}/4`}</span>
        </div>
        <p ref={statusRef} role="status" tabIndex={-1} className={styles.status}>
          {sent && 'Thank you. We have your enquiry and will contact you soon.'}
        </p>
        {errors.form && (
          <p ref={alertRef} role="alert" className={styles.formError}>
            {errors.form}
          </p>
        )}

        <div className={styles.field} key={`n-${fieldKey}`}>
          <label htmlFor="enq-name">Your name</label>
          <input
            id="enq-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            defaultValue={values?.name ?? ''}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'enq-name-err' : undefined}
          />
          {errors.name && (
            <p id="enq-name-err" className={styles.error}>
              {errors.name}
            </p>
          )}
        </div>

        <div className={styles.field} key={`p-${fieldKey}`}>
          <label htmlFor="enq-phone">Mobile number</label>
          <input
            id="enq-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            required
            maxLength={20}
            defaultValue={values?.phone ?? ''}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? 'enq-phone-hint enq-phone-err' : 'enq-phone-hint'}
          />
          <p id="enq-phone-hint" className={styles.hint}>
            10 digits, for example 98765 43210
          </p>
          {errors.phone && (
            <p id="enq-phone-err" className={styles.error}>
              {errors.phone}
            </p>
          )}
        </div>

        <div className={styles.field} key={`a-${fieldKey}`}>
          <label htmlFor="enq-area">Where does it hurt? (optional)</label>
          <select ref={areaField} id="enq-area" name="area" defaultValue={values?.area ?? ''}>
            <option value="">Choose an area</option>
            {BODY_AREAS.map((a) => (
              <option key={a.value} value={a.value}>
                {a.label}
              </option>
            ))}
          </select>
        </div>

        <fieldset className={styles.when} key={`w-${fieldKey}`} aria-describedby="enq-when-hint">
          <legend>When suits you? (optional)</legend>
          <div className={styles.field}>
            <label htmlFor="enq-day">Day</label>
            <select id="enq-day" name="day" defaultValue={values?.day ?? ''}>
              <option value="">Any day</option>
              {VISIT_DAYS.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>
          <div className={styles.field}>
            <label htmlFor="enq-time">Time</label>
            <select id="enq-time" name="time" defaultValue={values?.time ?? ''}>
              <option value="">Any time</option>
              {VISIT_TIMES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
          <p id="enq-when-hint" className={styles.hint}>
            This is not a booking yet. We will confirm a time with you.
          </p>
        </fieldset>

        <div className={styles.field} key={`m-${fieldKey}`}>
          <label htmlFor="enq-message">How can we help?</label>
          <textarea
            id="enq-message"
            name="message"
            rows={4}
            required
            maxLength={2000}
            defaultValue={values?.message ?? ''}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? 'enq-message-hint enq-message-err' : 'enq-message-hint'}
          />
          <p id="enq-message-hint" className={styles.hint}>
            Please do not include medical details. We will ask about those at your visit.
          </p>
          {errors.message && (
            <p id="enq-message-err" className={styles.error}>
              {errors.message}
            </p>
          )}
        </div>

        {/* Honeypot: people never see it; bots fill it. */}
        <div className={styles.trap} aria-hidden="true">
          <label>
            Leave this empty
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className={styles.consent} key={`c-${fieldKey}`}>
          <input
            id="enq-consent"
            name="consent"
            type="checkbox"
            required
            defaultChecked={values?.consent ?? false}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? 'enq-consent-err' : undefined}
          />
          <label htmlFor="enq-consent">
            I agree that {practiceName} may store my name, number, message, preferred time and the area I choose, to reply to this enquiry.
          </label>
        </div>
        {errors.consent && (
          <p id="enq-consent-err" className={styles.error}>
            {errors.consent}
          </p>
        )}
        <p className={styles.hint}>
          Read our <Link href="/privacy">privacy page</Link>.
        </p>

        <button type="submit" className="btn" disabled={pending}>
          {pending ? 'Sending…' : 'Send enquiry'}
        </button>
      </form>
      {sent && <ThankYou answer={state} text="We have your enquiry and will contact you soon to arrange a time." onClose={() => statusRef.current?.focus({ preventScroll: true })} />}
    </>
  )
}
