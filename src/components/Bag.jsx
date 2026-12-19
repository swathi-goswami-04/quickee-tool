import ProductImage from './ProductImage'
import Num from './Num'
import {PRODUCTS} from '../data/products'
import {COUPONS} from '../data/coupons'
import {useStore} from '../store/StoreContext'
import {fmt} from '../utils/format'
import {DELIVERY_FEE, FREE_DELIVERY_ABOVE} from '../utils/pricing'

export default function Bag({go}) {
  const {bag, coupon, dispatch, totals: t, count, toast} = useStore()
  if (!bag.length) return (
    <div className="empty"><div className="big">🪐</div><h2>Your bag is floating empty</h2><p>Add something from the wreckage and it will show up here.</p><button className="btn" onClick={() => go('list')}>Back to shopping</button></div>
  )
  const c = COUPONS.find(x => x.code === coupon)
  const remove = k => { const item = bag[k]; dispatch({type: 'remove', k}); toast('Item removed.', () => dispatch({type: 'restore', k, item})) }
  return (
    <>
      <button className="lnk" onClick={() => go('list')}>← Keep shopping</button>
      <h2>Your bag ({count})</h2>
      <div className="two">
        <div className="box">
          {bag.map((i, k) => { const p = PRODUCTS[i.id]; return (
            <div className="row" key={i.id + i.v}>
              <div className="tile s"><ProductImage id={i.id} /></div>
              <div>
                <small>{p.b}</small><h3>{p.n}</h3>
                <select aria-label={`Variant for ${p.n}`} value={i.v} onChange={e => dispatch({type: 'variant', k, v: e.target.value})}>{p.v.map(v => <option key={v}>{v}</option>)}</select>
                <p className="pr"><b>{fmt(p.p * i.q)}</b><s>{fmt(p.m * i.q)}</s></p>
                <span className="step">
                  <button aria-label="Decrease quantity" onClick={() => dispatch({type: 'qty', k, d: -1})}>−</button><b aria-live="polite">{i.q}</b><button aria-label="Increase quantity" onClick={() => dispatch({type: 'qty', k, d: 1})}>+</button>
                </span>{' '}
                <button className="lnk" onClick={() => remove(k)}>Remove</button>
              </div>
            </div>
          )})}
        </div>
        <div className="stick">
          <div className="box">
            {c ? <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><span><span className="code">{c.code}</span> applied</span><button className="lnk" onClick={() => dispatch({type: 'coupon', code: null})}>Remove</button></div>
              : <button className="lnk" onClick={() => go('cp')}>Apply a coupon</button>}
            {c && <button className="lnk" onClick={() => go('cp')}>Change coupon</button>}
          </div>
          <div className="box sum">
            <h3>Price details</h3>
            <div><span>Total MRP</span><span>{fmt(t.m)}</span></div>
            <div><span>Discount</span><span className="g">−{fmt(t.disc)}</span></div>
            <div><span>Coupon discount</span><span className="g">{t.cd ? '−' + fmt(t.cd) : '–'}</span></div>
            <div><span>Delivery fee</span><span>{t.del ? fmt(t.del) : 'Free'}</span></div>
            {t.del > 0 && <div className="nudge">Add {fmt(FREE_DELIVERY_ABOVE + 1 - t.s)} more for free delivery</div>}
            <div className="tot"><span>Amount payable</span><span><Num v={t.pay} /></span></div>
            <div className="save">You’re saving <Num v={t.disc + t.cd + (t.del ? 0 : DELIVERY_FEE)} /></div>
          </div>
          <button className="btn" style={{width: '100%'}} onClick={() => go('co')}>Checkout · {fmt(t.pay)}</button>
        </div>
      </div>
    </>
  )
}
