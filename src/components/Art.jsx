// Procedural "orbit diagram" per product: same id always gives the same drawing.
const PAL = [['#d9d4ff', '#2b1d8f'], ['#ffd9c9', '#8a2a0c'], ['#cfe8d8', '#14523a'], ['#f3e6a6', '#5e4a00'], ['#d2e3f5', '#12456f'], ['#f3cfe0', '#7d1c4d']]
const rng = seed => { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280 }

export default function Art({id}) {
  const r = rng(id + 3), [bg, fg] = PAL[id % PAL.length]
  const cx = 75 + r() * 50, cy = 75 + r() * 50, R = 24 + r() * 34, crescent = r() > 0.45
  const orbits = [0, 1, 2].map(i => { const rx = R + 22 + i * (16 + r() * 12); return {rx, ry: rx * (0.22 + r() * 0.3), rot: r() * 180, a: r() * 6.28} })
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="" style={{display: 'block', width: '100%', height: '100%'}}>
      <rect width="200" height="200" fill={bg} />
      {orbits.map((o, i) => (
        <g key={i} transform={`rotate(${o.rot} ${cx} ${cy})`}>
          <ellipse cx={cx} cy={cy} rx={o.rx} ry={o.ry} fill="none" stroke={fg} strokeWidth="1" opacity=".7" />
          <circle cx={cx + o.rx * Math.cos(o.a)} cy={cy + o.ry * Math.sin(o.a)} r={3 + i} fill={fg} />
        </g>
      ))}
      <circle cx={cx} cy={cy} r={R} fill={fg} />
      {crescent && <circle cx={cx + R * 0.38} cy={cy - R * 0.3} r={R * 0.92} fill={bg} opacity=".92" />}
    </svg>
  )
}
