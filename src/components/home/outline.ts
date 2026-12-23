/** Smooth closed outline through a list of points (Catmull-Rom turned into Béziers). */
export function outline(points: number[][]) {
  const n = points.length
  const at = (i: number) => points[(i + n) % n]
  const f = (v: number) => Math.round(v * 10) / 10
  let d = `M${at(0).join(' ')}`
  for (let i = 0; i < n; i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${c.join(' ')}`
  }
  return d + 'Z'
}
