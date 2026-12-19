import {useEffect, useRef, useState} from 'react'
import {fmt} from '../utils/format'
import {reduceMotion} from '../utils/motion'

/** Money that counts up or down to its new value instead of jumping. */
export default function Num({v}) {
  const [shown, setShown] = useState(v), cur = useRef(v)
  useEffect(() => {
    if (reduceMotion()) { cur.current = v; setShown(v); return }
    const from = cur.current, t0 = performance.now(); let id
    const step = t => { const k = Math.min(1, (t - t0) / 450); cur.current = Math.round(from + (v - from) * (1 - Math.pow(1 - k, 3))); setShown(cur.current); if (k < 1) id = requestAnimationFrame(step) }
    id = requestAnimationFrame(step)
    return () => cancelAnimationFrame(id)
  }, [v])
  return fmt(shown)
}
