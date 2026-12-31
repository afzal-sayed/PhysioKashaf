'use client'

import { useEffect, useRef, useState } from 'react'

import { outline } from './outline'
import styles from './RangeOfMotion.module.css'

type Joint = {
  name: string
  max: number
  /** Pivot in the drawing, and how far from it the handle sits. */
  x: number
  y: number
  reach: number
  /** 1 swings towards the front of the body, -1 towards the back. */
  dir: 1 | -1
  /** Where the movement starts, in degrees from straight down, and whether it rises (1) or lowers (-1). */
  base: number
  turn: 1 | -1
  start: number
  /** Small joints are shown closer: scale, and where the pivot goes on screen. */
  view?: [number, number, number]
  uses: [number, string][]
}

/* Typical full ranges and everyday examples, rounded. A guide for visitors, not clinical data. */
const joints: Joint[] = [
  { name: 'Neck', max: 50, x: 206, y: 118, reach: 90, dir: 1, base: 180, turn: -1, start: 15, view: [1.6, 170, 250], uses: [[15, 'Read at a desk'], [30, 'Look down at your phone'], [45, 'Bring your chin to your chest']] },
  { name: 'Shoulder', max: 180, x: 214, y: 150, reach: 142, dir: 1, base: 0, turn: 1, start: 55, uses: [[60, 'Shake someone’s hand'], [120, 'Reach a high shelf'], [165, 'Stretch fully overhead']] },
  { name: 'Elbow', max: 145, x: 214, y: 222, reach: 84, dir: 1, base: 0, turn: 1, start: 35, view: [1.35, 180, 240], uses: [[60, 'Carry a tray'], [90, 'Type at a desk'], [130, 'Bring a cup to your lips']] },
  { name: 'Wrist', max: 70, x: 276, y: 223, reach: 48, dir: 1, base: 90, turn: 1, start: 15, view: [2.3, 230, 280], uses: [[20, 'Type on a keyboard'], [40, 'Push a door open'], [60, 'Push up from a chair']] },
  { name: 'Back', max: 90, x: 209, y: 262, reach: 168, dir: 1, base: 180, turn: -1, start: 20, uses: [[20, 'Wash your face at a sink'], [45, 'Load a washing machine'], [80, 'Pick something up off the floor']] },
  { name: 'Hip', max: 120, x: 209, y: 268, reach: 118, dir: 1, base: 0, turn: 1, start: 30, uses: [[30, 'Walk with an easy stride'], [65, 'Climb stairs'], [110, 'Put on your socks']] },
  { name: 'Knee', max: 135, x: 206, y: 372, reach: 96, dir: -1, base: 0, turn: 1, start: 30, view: [1.15, 230, 300], uses: [[60, 'Walk comfortably'], [90, 'Climb stairs'], [120, 'Squat down low']] },
  { name: 'Ankle', max: 50, x: 204, y: 462, reach: 50, dir: 1, base: 90, turn: -1, start: 10, view: [2.3, 180, 230], uses: [[10, 'Press a car pedal'], [20, 'Push off as you walk'], [40, 'Rise onto your toes']] },
]

/* Side view, facing right. Every part that can turn is its own outline. */
const head = outline([
  [214, 38], [232, 46], [238, 62], [243, 79], [236, 84], [235, 97], [223, 104], [222, 124], [207, 130], [198, 118], [196, 100], [187, 80], [189, 54], [200, 42],
])
const torso = outline([
  [212, 111], [224, 119], [235, 136], [245, 164], [242, 196], [237, 226], [236, 256], [234, 280], [210, 292], [186, 282], [180, 262], [183, 238], [192, 214], [184, 184], [180, 156], [189, 133], [201, 118],
])
const thigh = outline([
  [208, 248], [232, 262], [236, 292], [230, 332], [223, 372], [210, 387], [196, 374], [191, 336], [184, 298], [182, 268],
])
const shin = outline([
  [208, 358], [223, 370], [222, 402], [215, 440], [213, 462], [204, 471], [195, 462], [198, 440], [188, 408], [194, 372],
])
const foot = outline([[204, 451], [215, 457], [228, 464], [243, 472], [238, 479], [198, 479], [193, 464]])
const upperArm = outline([
  [214, 130], [230, 142], [230, 170], [225, 200], [224, 224], [214, 235], [204, 224], [203, 196], [198, 168], [199, 142],
])
const forearm = outline([
  [214, 210], [225, 222], [222, 246], [219, 270], [220, 284], [213, 291], [207, 284], [209, 270], [203, 244], [203, 222],
])
const hand = outline([[213, 276], [221, 285], [223, 297], [219, 315], [213, 322], [208, 312], [207, 288]])

/* On phones the angle sits beside the figure; for these joints the free space is on the right. */
const RIGHT = ['Elbow', 'Wrist', 'Ankle']

const round = (n: number) => Math.round(n * 10) / 10
const point = (j: Joint, deg: number, r: number) => {
  const a = ((j.base + j.turn * deg) * Math.PI) / 180
  return [round(j.x + j.dir * Math.sin(a) * r), round(j.y + Math.cos(a) * r)]
}

/** The nearest allowed angle for a pointer at this offset from the pivot. */
function angleAt(j: Joint, dx: number, dy: number) {
  const raw = (Math.atan2(dx * j.dir, dy) * 180) / Math.PI
  const deg = (((raw - j.base) * j.turn) % 360 + 360) % 360
  if (deg <= j.max) return Math.round(deg)
  return deg - j.max < 360 - deg ? j.max : 0
}

export function RangeOfMotion() {
  const [index, setIndex] = useState(1)
  const [angle, setAngle] = useState(joints[1].start)
  const scene = useRef<SVGGElement>(null)
  const handle = useRef<SVGGElement>(null)

  // Browsers ignore touch-action on a shape inside an SVG, so a finger on the handle would scroll the
  // page. React's own touch listeners cannot stop that; this one can.
  useEffect(() => {
    const el = handle.current
    const hold = (e: TouchEvent) => e.preventDefault()
    el?.addEventListener('touchstart', hold, { passive: false })
    return () => el?.removeEventListener('touchstart', hold)
  }, [])
  const joint = joints[index]
  const [zoom, viewX, viewY] = joint.view ?? [1, joint.x, joint.y]
  const u = 1 / zoom // keeps marks and handle the same size on screen when zoomed
  const [hx, hy] = point(joint, angle, joint.reach)

  /** How far a joint is bent in the drawing, including poses that make another joint visible. */
  function bend(name: string) {
    if (joint.name === name) return angle
    if (joint.name === 'Wrist' && name === 'Elbow') return 90
    if (joint.name === 'Hip' && name === 'Knee') return round(angle * 0.85)
    return 0
  }
  const rotate = (name: string, x: number, y: number) => {
    const j = joints.find((k) => k.name === name)!
    return `rotate(${round(-j.dir * j.turn * bend(name))} ${x} ${y})`
  }

  function drag(e: React.PointerEvent) {
    const m = e.currentTarget.hasPointerCapture(e.pointerId) && scene.current?.getScreenCTM()
    if (!m) return
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse())
    setAngle(angleAt(joint, p.x - joint.x, p.y - joint.y))
  }

  return (
    <div className={styles.grid}>
      <svg className={styles.figure} viewBox="0 -44 440 544" aria-hidden="true">
        <defs>
          <linearGradient id="rom-body" gradientUnits="userSpaceOnUse" x1="180" y1="40" x2="250" y2="480">
            <stop offset="0" stopColor="#d9f5f1" />
            <stop offset="1" stopColor="#2f8390" />
          </linearGradient>
        </defs>

        <g
          ref={scene}
          className={styles.scene}
          style={{ transform: `translate(${round(viewX - joint.x * zoom)}px, ${round(viewY - joint.y * zoom)}px) scale(${zoom})` }}
        >
          {Array.from({ length: Math.floor(joint.max / 5) + 1 }, (_, i) => {
            const deg = i * 5
            const [x1, y1] = point(joint, deg, joint.reach + (deg % 30 === 0 ? 24 : 30) * u)
            const [x2, y2] = point(joint, deg, joint.reach + 40 * u)
            return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={2 * u} className={styles.tick} data-on={deg <= angle} />
          })}

          <g className={styles.body} fill="url(#rom-body)">
            <g className={styles.trunk}>
              <g transform={rotate('Hip', 209, 268)}>
                <path d={thigh} />
                <g transform={rotate('Knee', 206, 372)}>
                  <path d={shin} />
                  <path d={foot} transform={rotate('Ankle', 204, 462)} />
                </g>
              </g>
              <g transform={rotate('Back', 209, 262)}>
                <path d={torso} />
                <path d={head} transform={rotate('Neck', 206, 118)} />
              </g>
            </g>
            <g className={styles.arm} transform={rotate('Back', 209, 262)}>
              <g transform={rotate('Shoulder', 214, 150)}>
                <path d={upperArm} />
                <g transform={rotate('Elbow', 214, 222)}>
                  <path d={forearm} />
                  <path d={hand} transform={rotate('Wrist', 213, 284)} />
                </g>
              </g>
            </g>
          </g>

          <circle cx={joint.x} cy={joint.y} r={9 * u} strokeWidth={4 * u} className={styles.pivot} />
          <line x1={joint.x} y1={joint.y} x2={hx} y2={hy} strokeWidth={2 * u} strokeDasharray={`${4 * u} ${5 * u}`} className={styles.needle} />
          <g
            ref={handle}
            data-handle
            className={styles.handle}
            transform={`translate(${hx} ${hy}) scale(${u})`}
            onPointerDown={(e) => {
              e.preventDefault()
              e.currentTarget.setPointerCapture(e.pointerId)
            }}
            onPointerMove={drag}
          >
            <circle r="37" fill="transparent" />
            <circle r="20" className={styles.grip} />
            <path d="M-7 -4L0 -10L7 -4M-7 4L0 10L7 4" className={styles.gripMark} />
          </g>
        </g>
      </svg>

      <div className={styles.side}>
        <div className={`strip ${styles.tabs}`} role="group" aria-label="Choose a joint">
          {joints.map((j, i) => (
            <button
              key={j.name}
              type="button"
              aria-pressed={i === index}
              onClick={(e) => {
                e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' })
                setIndex(i)
                setAngle(j.start)
              }}
            >
              {j.name}
            </button>
          ))}
        </div>
        <p className={styles.reading} data-reading data-right={RIGHT.includes(joint.name)}>
          {angle}°
        </p>
        <label className={styles.slider}>
          <span>{joint.name} angle</span>
          <input
            type="range"
            min={0}
            max={joint.max}
            value={angle}
            aria-valuetext={`${angle} degrees of about ${joint.max}`}
            style={{ '--fill': `${(angle / joint.max) * 100}%` } as React.CSSProperties}
            onChange={(e) => setAngle(Number(e.target.value))}
          />
        </label>
        <ul className={styles.uses}>
          {joint.uses.map(([deg, text]) => (
            <li key={text} data-reached={angle >= deg}>
              <span>{deg}°</span>
              {text}
            </li>
          ))}
        </ul>
        <p className={styles.note}>
          A rough guide with rounded numbers, not a measurement. Everyone moves differently, and we measure yours at the
          first visit.
        </p>
      </div>
    </div>
  )
}
