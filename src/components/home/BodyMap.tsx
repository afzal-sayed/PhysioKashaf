'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'

import { useMotion } from '@/components/motion/MotionProvider'
import { rememberArea } from '@/lib/bodyAreas'
import { BOOK_HREF } from '@/lib/contact'

import { BodyFigure } from './BodyFigure'
import styles from './BodyMap.module.css'

const areas = [
  { name: 'Neck', x: 130, y: 86, checks: ['How far you can turn and tilt', 'Posture during work and sleep', 'Arm symptoms such as tingling'] },
  { name: 'Shoulder', x: 176, y: 116, checks: ['How high and far you can reach', 'Strength around the shoulder blade', 'Which movements hurt'] },
  { name: 'Upper back', x: 130, y: 142, checks: ['Turning and bending sideways', 'Posture at your desk', 'How your ribs move as you breathe'] },
  { name: 'Elbow', x: 62, y: 207, checks: ['Bending, straightening and turning your palm', 'Grip strength', 'Lifting and repeated tasks'] },
  { name: 'Wrist', x: 210, y: 266, checks: ['Movement in every direction', 'Grip and pinch strength', 'Tingling or numbness in your fingers'] },
  { name: 'Lower back', x: 130, y: 218, checks: ['Bending and straightening', 'Hip and trunk strength', 'How you sit and lift'] },
  { name: 'Hip', x: 96, y: 262, checks: ['Bending and turning your leg', 'Strength standing on one leg', 'Walking and getting up from a chair'] },
  { name: 'Knee', x: 155, y: 355, checks: ['Bend and straighten range', 'Walking and stair pattern', 'Thigh and hip strength'] },
  { name: 'Ankle', x: 103, y: 440, checks: ['Ankle range and swelling', 'Balance on one leg', 'Footwear and walking'] },
]

export function BodyMap() {
  const [selected, setSelected] = useState(areas.findIndex((a) => a.name === 'Lower back'))
  const [zoomed, setZoomed] = useState(false)
  const area = areas[selected]
  const { enabled } = useMotion()

  const chips = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const choose = (i: number) => {
    setSelected(i)
    setZoomed(true)
    // On phones the answer sits below the figure: bring it into view.
    requestAnimationFrame(() => {
      const row = chips.current
      const chip = row?.children[i] as HTMLElement | undefined
      if (row && chip) row.scrollTo({ left: chip.offsetLeft - row.offsetLeft - (row.clientWidth - chip.clientWidth) / 2, behavior: enabled ? 'smooth' : 'auto' })
      panel.current?.scrollIntoView({ block: 'nearest' })
    })
  }

  return (
    <section id="pain" className={`dark sheet ${styles.pain}`}>
      <div className="wrap">
        <h2>Where does it hurt?</h2>
        <p>Tap a spot to see what an assessment would look at.</p>
        <div className={styles.map}>
          <div className={styles.window}>
            <div
              className={styles.body}
              data-zoom={zoomed ? 'in' : 'out'}
              style={{ transformOrigin: `${area.x / 2.6}% ${area.y / 4.8}%` }}
            >
              <BodyFigure />
              {areas.map((a, i) => (
                <button
                  key={a.name}
                  type="button"
                  className={styles.spot}
                  style={{ left: `${a.x / 2.6}%`, top: `${a.y / 4.8}%` }}
                  aria-label={a.name}
                  aria-pressed={selected === i}
                  onClick={() => choose(i)}
                />
              ))}
            </div>
          </div>
          <div>
            <div ref={chips} className={`strip ${styles.chips}`}>
              {areas.map((a, i) => (
                <button key={a.name} type="button" className={styles.chip} aria-pressed={selected === i} onClick={() => choose(i)}>
                  {a.name}
                </button>
              ))}
              {zoomed && (
                <button type="button" className={styles.reset} onClick={() => setZoomed(false)}>
                  Whole body
                </button>
              )}
            </div>
            <div ref={panel} className={styles.panel} aria-live="polite">
              <div key={area.name} className={styles.swap}>
                <h3>{area.name}</h3>
                <p>An assessment usually checks:</p>
                <ul>
                  {area.checks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
              <Link className="btn" href={BOOK_HREF} onClick={() => rememberArea(area.name)}>
                Book for this
              </Link>
              <p className={styles.warn}>
                Sudden weakness or numbness, or severe pain after a fall, needs a doctor urgently.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
