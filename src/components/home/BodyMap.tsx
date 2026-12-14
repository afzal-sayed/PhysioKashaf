'use client'

import { useState } from 'react'

import styles from './BodyMap.module.css'

const areas = [
  { name: 'Neck', x: 130, y: 86, checks: ['How far you can turn and tilt', 'Posture during work and sleep', 'Arm symptoms such as tingling'] },
  { name: 'Shoulder', x: 176, y: 116, checks: ['How high and far you can reach', 'Strength around the shoulder blade', 'Which movements hurt'] },
  { name: 'Lower back', x: 130, y: 218, checks: ['Bending and straightening', 'Hip and trunk strength', 'How you sit and lift'] },
  { name: 'Knee', x: 155, y: 355, checks: ['Bend and straighten range', 'Walking and stair pattern', 'Thigh and hip strength'] },
  { name: 'Ankle', x: 103, y: 440, checks: ['Ankle range and swelling', 'Balance on one leg', 'Footwear and walking'] },
]

export function BodyMap() {
  const [selected, setSelected] = useState(2)
  const area = areas[selected]

  return (
    <section id="pain" className={styles.pain}>
      <div className="wrap">
        <h2>Where does it hurt?</h2>
        <p>Tap a spot to see what an assessment would look at.</p>
        <div className={styles.map}>
          <div className={styles.body}>
            <svg viewBox="0 0 260 480" aria-hidden="true">
              <g stroke="#bcd9dd" strokeLinecap="round" fill="none">
                <path d="M130 110V250" strokeWidth="84" />
                <path d="M84 112L48 260M176 112L212 260" strokeWidth="30" />
                <path d="M108 265L102 450M152 265L158 450" strokeWidth="38" />
              </g>
              <circle cx="130" cy="42" r="34" fill="#bcd9dd" />
            </svg>
            {areas.map((a, i) => (
              <button
                key={a.name}
                type="button"
                className={styles.spot}
                style={{ left: `${a.x / 2.6}%`, top: `${a.y / 4.8}%` }}
                aria-label={a.name}
                aria-pressed={selected === i}
                onClick={() => setSelected(i)}
              />
            ))}
          </div>
          <div>
            <div className={styles.chips}>
              {areas.map((a, i) => (
                <button
                  key={a.name}
                  type="button"
                  className={styles.chip}
                  aria-pressed={selected === i}
                  onClick={() => setSelected(i)}
                >
                  {a.name}
                </button>
              ))}
            </div>
            <div className={styles.panel} aria-live="polite">
              <h3>{area.name}</h3>
              <p>An assessment usually checks:</p>
              <ul>
                {area.checks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <a className="btn" href="#book">
                Book for this
              </a>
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
