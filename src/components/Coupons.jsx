import {useState} from 'react'
import {COUPONS} from '../data/coupons'
import {useStore} from '../store/StoreContext'
import {fmt, fmtDate} from '../utils/format'
import {couponDiscount, couponStatus} from '../utils/pricing'

export default function Coupons({go}) {
  const {coupon, dispatch, totals: t, toast} = useStore()
  const [code, setCode] = useState(''), [err, setErr] = useState('')
  const usable = COUPONS.filter(c => couponStatus(c, t.s) === true)
  const locked = COUPONS.filter(c => couponStatus(c, t.s) !== true)
  const best = [...usable].sort((a, b) => couponDiscount(b, t.s) - couponDiscount(a, t.s))[0]

  const apply = c => { dispatch({type: 'coupon', code: c.code}); toast('Coupon ' + c.code + ' applied'); go('bag') }
  const submit = e => {
    e.preventDefault()
    const raw = code.trim().toUpperCase(), c = COUPONS.find(x => x.code === raw)
    if (!raw) return setErr('Enter a coupon code to apply it.')
    if (!c) return setErr(`“${raw}” isn’t a valid coupon code. Check the spelling and try again.`)
    const st = couponStatus(c, t.s)
    if (st !== true) return setErr(`${c.code}: ${st}.`)
    apply(c)
  }
  const Card = ({c, ok}) => (
    <div className={'cp' + (ok ? '' : ' no') + (best === c ? ' best' : '')}>
      <div style={{display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center'}}>
        <span><span className="code">{c.code}</span>{best === c && <span className="tag">Best offer</span>}</span>
        {ok && <button className="btn sm" onClick={() => apply(c)}>{coupon === c.code ? 'Applied' : 'Apply'}</button>}
      </div>
      <h3 style={{marginTop: 8}}>{c.ti}</h3><p style={{margin: '2px 0'}}>{c.d}</p>
      <small>Min order {fmt(c.min)} · Expires {fmtDate(c.x)}</small>
      {ok ? best === c && <p className="g" style={{margin: '4px 0'}}>Saves you {fmt(couponDiscount(c, t.s))}</p> : <p className="err" style={{margin: '4px 0'}}>{couponStatus(c, t.s)}</p>}
    </div>
  )
  return (
    <>
      <button className="lnk" onClick={() => go('bag')}>← Back to bag</button>
      <h2>Coupons</h2>
      <form className="bar" onSubmit={submit}>
        <input value={code} onChange={e => { setCode(e.target.value); setErr('') }} placeholder="Enter coupon code" aria-label="Coupon code" autoComplete="off" style={{textTransform: 'uppercase'}} />
        <button className="btn" type="submit">Apply</button>
      </form>
      <p className="err" role="alert">{err}</p>
      <h3>Available ({usable.length})</h3>
      {usable.length ? usable.map(c => <Card key={c.code} c={c} ok />) : <p>Nothing unlocked yet.</p>}
      <h3>Unavailable ({locked.length})</h3>
      {locked.map(c => <Card key={c.code} c={c} />)}
    </>
  )
}
