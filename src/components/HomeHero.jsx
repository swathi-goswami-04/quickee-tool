import {useEffect, useState} from 'react'
import {PRODUCTS} from '../data/products'
import {fmt} from '../utils/format'
import {reduceMotion} from '../utils/motion'
import ProductImage from './ProductImage'

const PICKS = [3, 6, 0] // featured product ids, rotated automatically
export default function HomeHero({onAdd}) {
  const [i, setI] = useState(0), [hold, setHold] = useState(false)
  useEffect(() => {
    if (hold || reduceMotion()) return
    const t = setInterval(() => setI(x => (x + 1) % PICKS.length), 4500)
    return () => clearInterval(t)
  }, [hold])
  const p = PRODUCTS[PICKS[i]]
  const shop = () => document.getElementById('shop')?.scrollIntoView({behavior: reduceMotion() ? 'auto' : 'smooth'})
  return (
    <section className="hp" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
      <svg className="hp-lines" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
        <path d="M430 0 C560 120 700 110 640 280 S380 470 470 600" /><path d="M0 560 C200 380 420 430 600 330" />
      </svg>
      <div className="hp-copy">
        <p className="eyebrow">Salvage of the day</p>
        <h1><span>All your orbit</span><b>finds are here</b></h1>
        <p className="lead">Everything here fell off something, got picked up, cleaned and boxed. {PRODUCTS.length} items in stock, shipped from Chennai.</p>
        <button className="cta light" onClick={shop}>Shop now <i aria-hidden="true">›</i></button>
      </div>
      <div className="hp-show">
        <div className="hp-block" />
        <div className="hp-img"><div className="hp-swap" key={p.id}><ProductImage id={p.id} alt={p.n} /></div></div>
        <div className="hp-track" aria-hidden="true">{PICKS.map((_, k) => <i key={k} className={k === i ? 'on' : ''} />)}</div>
        <div className="hp-thumbs">
          {PICKS.map((id, k) => { const q = PRODUCTS[id]; return (
            <button key={id} className={'th' + (k === i ? ' on' : '')} aria-pressed={k === i} aria-label={q.n} onClick={() => setI(k)}>
              <span className="th-art"><ProductImage id={id} /></span>
              {k === i && <span className="th-info"><b>{q.n}</b><span>{fmt(q.p)} <s>{fmt(q.m)}</s></span></span>}
            </button>
          )})}
        </div>
        <button className="btn sm hp-add" onClick={() => onAdd(p)}>Add {p.n.toLowerCase()} to bag</button>
      </div>
    </section>
  )
}
