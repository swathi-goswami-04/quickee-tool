import {useEffect, useState} from 'react'
import {PRODUCTS} from '../data/products'
import {fmt} from '../utils/format'
import VariantSheet from './VariantSheet'
import ProductImage from './ProductImage'
import HomeHero from './HomeHero'

const SORTS = {pl: (a, b) => a.p - b.p, ph: (a, b) => b.p - a.p, d: (a, b) => (b.m - b.p) / b.m - (a.m - a.p) / a.m}
const CATS = ['All', ...new Set(PRODUCTS.map(p => p.c))]
let seenSkeleton = false // skeleton only on the first visit of a session

const setTilt = (el, x, y) => { el.style.setProperty('--ry', x * 10 + 'deg'); el.style.setProperty('--rx', -y * 10 + 'deg') }
function Card({p, i, onAdd}) {
  const tilt = e => { if (e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); setTilt(e.currentTarget, (e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5) }
  return (
    <article className="card" style={{'--i': i % 8}}>
      <div className="tile" onPointerMove={tilt} onPointerLeave={e => setTilt(e.currentTarget, 0, 0)}><ProductImage id={p.id} /></div>
      <div className="bd">
        <small>{p.b}</small><h3>{p.n}</h3>
        <p className="pr"><b>{fmt(p.p)}</b><s>{fmt(p.m)}</s><span className="dc">{Math.round((p.m - p.p) / p.m * 100)}% off</span></p>
        <button className="btn alt" style={{width: '100%'}} onClick={() => onAdd(p)}>Add to bag</button>
      </div>
    </article>
  )
}

export default function ProductList() {
  const [cat, setCat] = useState('All'), [q, setQ] = useState(''), [sort, setSort] = useState('')
  const [loading, setLoading] = useState(!seenSkeleton), [open, setOpen] = useState(null)
  useEffect(() => { if (!loading) return; const t = setTimeout(() => { seenSkeleton = true; setLoading(false) }, 700); return () => clearTimeout(t) }, [loading])

  const items = PRODUCTS.filter(p => (cat === 'All' || p.c === cat) && (p.n + p.b).toLowerCase().includes(q.toLowerCase())).sort(SORTS[sort] || (() => 0))
  return (
    <>
      <HomeHero onAdd={setOpen} />
      <h2 id="shop" className="shop-h">Shop the drop</h2>
      <div className="bar">
        <input type="search" placeholder="Search the wreckage" aria-label="Search products" value={q} onChange={e => setQ(e.target.value)} />
        <select aria-label="Sort products" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="">Sort: featured</option><option value="pl">Price: low to high</option><option value="ph">Price: high to low</option><option value="d">Biggest discount</option>
        </select>
      </div>
      <div className="bar" role="group" aria-label="Category filter">
        {CATS.map(c => <button key={c} className={'chip' + (cat === c ? ' on' : '')} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      {loading ? <div className="grid">{Array.from({length: 8}, (_, i) => <div className="sk" key={i} />)}</div>
        : items.length ? <div className="grid">{items.map((p, i) => <Card key={p.id} p={p} i={i} onAdd={setOpen} />)}</div>
        : <div className="empty"><div className="big">🔭</div><h2>Nothing matches “{q}”</h2><p>Try a different word or clear the category.</p><button className="btn" onClick={() => { setCat('All'); setQ('') }}>Clear filters</button></div>}
      {open && <VariantSheet product={open} onClose={() => setOpen(null)} />}
    </>
  )
}
