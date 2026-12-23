type Props = {
  className?: string
  /** Number of degree marks along the half circle. */
  ticks?: number
  /** 0 to 1. Leave out when CSS drives the needle. */
  value?: number
  needleFx?: string
}

/**
 * The site's signature: a half circle of degree marks with a needle, like the tool used to
 * measure how far a joint moves. Decorative, so hidden from screen readers.
 */
export function Arc({ className, ticks = 13, value, needleFx }: Props) {
  return (
    <svg className={`arc ${className ?? ''}`} viewBox="-104 -104 208 116" aria-hidden="true">
      {Array.from({ length: ticks }, (_, i) => {
        const at = i / (ticks - 1)
        return (
          <line
            key={i}
            x1="0"
            y1={i % 3 === 0 ? -76 : -84}
            x2="0"
            y2="-98"
            transform={`rotate(${Math.round((at * 180 - 90) * 100) / 100})`}
            className="arc-tick"
            data-on={value === undefined ? undefined : at <= value + 0.001}
          />
        )
      })}
      <g
        className="arc-needle"
        data-fx={needleFx}
        style={value === undefined ? undefined : { transform: `rotate(${value * 180 - 90}deg)` }}
      >
        <line x1="0" y1="0" x2="0" y2="-66" />
        <circle r="8" />
      </g>
    </svg>
  )
}
