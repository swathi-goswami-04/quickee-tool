import {reduceMotion} from '../utils/motion'
// Procedural orbit diagram per product (same id = same drawing). Satellites travel their orbits.
const PAL = [['#cfe3ff', '#2a4fb0'], ['#ffd0e1', '#b3225e'], ['#cdf0d4', '#1d7a45'], ['#fff0a8', '#8a6a00'], ['#e2d4ff', '#5a30c0'], ['#ffd9bd', '#c2561a'], ['#c9f0f0', '#12727a']]
const rng = seed => { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280 }
const path = (rx, ry) => `M${rx},0 a${rx},${ry} 0 1,0 ${-2 * rx},0 a${rx},${ry} 0 1,0 ${2 * rx},0`

export default function Art({id}) {
  const r = rng(id + 3), [bg, fg] = PAL[id % PAL.length], still = reduceMotion()
  const cx = 75 + r() * 50, cy = 75 + r() * 50, R = 24 + r() * 34, crescent = r() > 0.45
  const orbits = [0, 1, 2].map(i => { const rx = R + 22 + i * (16 + r() * 12); return {rx, ry: rx * (0.22 + r() * 0.3), rot: r() * 180, dur: 5 + r() * 8, delay: r() * 10} })
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="" style={{display: 'block', width: '100%', height: '100%'}}>
      <rect width="200" height="200" fill={bg} />
      {orbits.map((o, i) => (
        <g key={i} transform={`rotate(${o.rot} ${cx} ${cy})`}>
          <ellipse cx={cx} cy={cy} rx={o.rx} ry={o.ry} fill="none" stroke={fg} strokeWidth="1" opacity=".7" />
          <g transform={`translate(${cx} ${cy})`}><circle cx={still ? o.rx : 0} r={3 + i} fill={fg}>
            {!still && <animateMotion dur={o.dur + 's'} begin={-o.delay + 's'} repeatCount="indefinite" path={path(o.rx, o.ry)} />}
          </circle></g>
        </g>
      ))}
      <g className="planet" style={{transformOrigin: `${cx}px ${cy}px`}}>
        <circle cx={cx} cy={cy} r={R} fill={fg} />
        {crescent && <circle cx={cx + R * 0.38} cy={cy - R * 0.3} r={R * 0.92} fill={bg} opacity=".92" />}
      </g>
    </svg>
  )
}
