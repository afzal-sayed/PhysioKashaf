import { outline } from './outline'
import styles from './BodyMap.module.css'

const right = [
  [130, 74], [142, 78], [145, 92], [160, 100], [181, 106], [193, 122], [199, 160], [207, 205], [215, 252], [221, 276],
  [215, 292], [206, 288], [202, 262], [190, 212], [180, 172], [175, 148], [170, 176], [165, 206], [172, 238], [178, 276],
  [174, 316], [168, 352], [171, 388], [164, 426], [163, 446], [174, 460], [152, 463], [150, 440], [146, 398], [148, 356],
  [140, 312], [131, 272],
]
const body = outline([...right, ...right.slice(1, -1).reverse().map(([x, y]) => [260 - x, y])])

const half = (
  <>
    <path d="M132 100C146 96 160 98 176 112" />
    <path d="M180 118L190 196M192 202L208 268M186 202L203 268" />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M131 ${114 + i * 13}C${148 + i} ${108 + i * 13} ${163 - i} ${116 + i * 13} ${161 - i * 2} ${128 + i * 12}C${156 - i * 2} ${136 + i * 11} 142 ${132 + i * 12} 134 ${128 + i * 13}`} />
    ))}
    <path d="M131 236C146 224 166 232 166 246C164 260 146 262 134 268" />
    <path d="M160 256L156 344M157 364L156 436M163 364L160 434" />
    <ellipse cx="157" cy="353" rx="7" ry="8" />
  </>
)

/** A translucent figure with a faint skeleton inside. */
export function BodyFigure() {
  return (
    <svg viewBox="0 0 260 480" aria-hidden="true">
      <defs>
        <linearGradient id="bm-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bff3ec" stopOpacity="0.5" />
          <stop offset="0.55" stopColor="#4fb3b5" stopOpacity="0.28" />
          <stop offset="1" stopColor="#8fe0d8" stopOpacity="0.42" />
        </linearGradient>
        <radialGradient id="bm-core" cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className={styles.skin}>
        <ellipse cx="130" cy="43" rx="22" ry="29" />
        <path d={body} />
      </g>
      <path d={body} fill="url(#bm-core)" />
      <g className={styles.bones}>
        <path d="M118 30C118 16 142 16 142 30C143 42 138 56 130 60C122 56 117 42 118 30Z" />
        {half}
        <g transform="matrix(-1 0 0 1 260 0)">{half}</g>
        {Array.from({ length: 15 }, (_, i) => (
          <rect key={i} x={126.5 - i * 0.12} y={72 + i * 11.2} width={7 + i * 0.24} height="7.4" rx="2.4" />
        ))}
      </g>
    </svg>
  )
}
