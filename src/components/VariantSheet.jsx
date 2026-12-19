import {useEffect, useState} from 'react'
import {useStore} from '../store/StoreContext'
import {fmt} from '../utils/format'
import {flyToBag} from '../utils/motion'

export default function VariantSheet({product: p, onClose}) {
  const {dispatch, toast} = useStore()
  const [v, setV] = useState(p.v[0])
  useEffect(() => { const k = e => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [onClose])
  const add = btn => { flyToBag(btn); dispatch({type: 'add', id: p.id, v}); toast(p.n + ' added to bag'); onClose() }
  return (
    <div className="sheetbg" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="sheet" role="dialog" aria-label={`Choose option for ${p.n}`}>
        <h2>{p.n}</h2>
        <p>{fmt(p.p)} <s>{fmt(p.m)}</s></p>
        <div className="bar" role="radiogroup" aria-label="Variant">
          {p.v.map(x => <button key={x} className={'chip' + (v === x ? ' on' : '')} role="radio" aria-checked={v === x} onClick={() => setV(x)}>{x}</button>)}
        </div>
        <button className="btn" style={{width: '100%'}} onClick={e => add(e.currentTarget)} autoFocus>Add to bag · {fmt(p.p)}</button>
      </div>
    </div>
  )
}
