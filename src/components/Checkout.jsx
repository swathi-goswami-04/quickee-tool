import {useRef, useState} from 'react'
import {BANKS} from '../data/banks'
import {PRODUCTS} from '../data/products'
import {useStore} from '../store/StoreContext'
import {fmt} from '../utils/format'
import Num from './Num'
import {brand, COD_LIMIT, validatePayment} from '../utils/payment'

const ADDRS = ['Home – 14, Lake View Road, Adyar, Chennai 600020', 'Work – 7, Tech Park Road, Taramani, Chennai 600113']
const digits = (v, n) => v.replace(/\D/g, '').slice(0, n)
const fmtInput = {
  cn: v => digits(v, 16).replace(/(.{4})/g, '$1 ').trim(),
  ex: v => { const d = digits(v, 4); return d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d },
  cv: v => digits(v, 3),
}

// Top-level (not defined inside Checkout) so inputs keep focus while typing
const Fld = ({f, set, l, n, ph, ...x}) => <div className="fld"><label htmlFor={n}>{l}</label><input id={n} value={f[n] || ''} onChange={e => set(n, e.target.value)} placeholder={ph} autoComplete="off" {...x} /></div>

export default function Checkout({go, onPaid}) {
  const {bag, totals: t, count, toast} = useStore()
  const [pay, setPay] = useState('upi'), [f, setF] = useState({}), [err, setErr] = useState('')
  const [busy, setBusy] = useState(false), [addr, setAddr] = useState(0), [nAddr, setNAddr] = useState(1)
  const lock = useRef(false) // blocks double taps even before React re-renders
  const method = pay === 'cod' && t.pay >= COD_LIMIT ? 'upi' : pay
  const v = validatePayment(method, f, t.pay)
  const set = (k, val) => { setF(o => ({...o, [k]: (fmtInput[k] || (x => x))(val), ...(k === 'upi' ? {app: ''} : {})})); setErr('') }

  const submit = () => {
    if (lock.current || !v.ok) return
    lock.current = true; setBusy(true); setErr('')
    setTimeout(() => {
      lock.current = false; setBusy(false)
      if (method === 'upi' && !f.app && (f.upi || '').toLowerCase() === 'fail@upi')
        return setErr('Payment failed. Your bank didn’t approve this UPI request and no money was deducted. Check the UPI ID or try another method.')
      const label = {upi: 'UPI (' + (f.app || f.upi) + ')', card: brand(f.cn.replace(/\s/g, '')) + ' card ending ' + f.cn.slice(-4), nb: 'Net banking (' + f.bank + ')', cod: 'Cash on delivery'}[method]
      const eta = new Date(); eta.setDate(eta.getDate() + 4)
      onPaid({id: 'QK' + Date.now().toString(36).toUpperCase().slice(-8), amt: t.pay, m: label,
        dt: new Date().toLocaleString('en-IN', {dateStyle: 'medium', timeStyle: 'short'}),
        eta: eta.toLocaleDateString('en-IN', {weekday: 'short', day: 'numeric', month: 'short'}),
        items: bag.map(i => `${PRODUCTS[i.id].n} (${i.v}) × ${i.q}`)})
    }, 1800)
  }

  const tab = (k, l, dis) => <button key={k} className={'chip' + (method === k ? ' on' : '')} role="tab" aria-selected={method === k} aria-disabled={!!dis}
    onClick={() => dis ? toast('Cash on delivery is only for orders under ₹5,000') : (setPay(k), setErr(''))}>{l}</button>
  const panel = {
    upi: <><div className="bar" role="group" aria-label="UPI apps">{['Google Pay', 'PhonePe', 'Paytm'].map(a => <button key={a} className={'chip' + (f.app === a ? ' on' : '')} aria-pressed={f.app === a} onClick={() => setF(o => ({...o, app: o.app === a ? '' : a}))}>{a}</button>)}</div><Fld f={f} set={set} l="Or enter your UPI ID" n="upi" ph="name@bank" inputMode="email" /></>,
    card: <><Fld f={f} set={set} l="Card number" n="cn" ph="1234 5678 9012 3456" inputMode="numeric" /><p className="g" aria-live="polite" style={{margin: '-6px 0 8px'}}>{brand((f.cn || '').replace(/\s/g, ''))}</p>
      <div className="two2"><Fld f={f} set={set} l="Expiry" n="ex" ph="MM/YY" inputMode="numeric" /><Fld f={f} set={set} l="CVV" n="cv" ph="•••" inputMode="numeric" type="password" /></div><Fld f={f} set={set} l="Name on card" n="nm" ph="As printed on card" /><small>Demo only. Don’t enter a real card.</small></>,
    nb: <><div className="bar" role="group" aria-label="Popular banks">{BANKS.slice(0, 4).map(b => <button key={b} className={'chip' + (f.bank === b ? ' on' : '')} aria-pressed={f.bank === b} onClick={() => set('bank', b)}>{b}</button>)}</div>
      <label htmlFor="bk">All banks</label><select id="bk" value={f.bank || ''} onChange={e => set('bank', e.target.value)}><option value="">Choose your bank</option>{BANKS.map(b => <option key={b}>{b}</option>)}</select></>,
    cod: <p>Pay in cash when your order arrives. Available on orders under ₹5,000.</p>,
  }[method]
  return (
    <>
      <button className="lnk" onClick={() => go('bag')}>← Back to bag</button>
      <h2>Checkout</h2>
      <div className="two">
        <div>
          <div className="box"><h3>Deliver to</h3><p>{ADDRS[addr]}</p>
            <button className="lnk" onClick={() => setAddr((addr + 1) % nAddr)}>Change address</button>
            <button className="lnk" onClick={() => { setNAddr(2); setAddr(1); toast('Mock address added') }}>Add new address</button></div>
          <div className="box"><h3>Payment</h3>
            <div className="tabs" role="tablist">{tab('upi', 'UPI')}{tab('card', 'Card')}{tab('nb', 'Net banking')}{tab('cod', 'Cash on delivery', t.pay >= COD_LIMIT)}</div>
            {err && <div className="banner" role="alert">{err}</div>}
            {panel}<p className="err" role="alert">{v.msg}</p></div>
        </div>
        <div className="stick">
          <div className="box sum"><h3>Order summary</h3>
            <div><span>Items ({count})</span><span>{fmt(t.s)}</span></div>
            <div><span>Coupon discount</span><span className="g">{t.cd ? '−' + fmt(t.cd) : '–'}</span></div>
            <div><span>Delivery</span><span>{t.del ? fmt(t.del) : 'Free'}</span></div>
            <div className="tot"><span>Amount payable</span><span><Num v={t.pay} /></span></div></div>
          <div className="paybar"><button className="btn" disabled={!v.ok || busy} onClick={submit}>{busy ? 'Processing…' : 'Pay ' + fmt(t.pay)}</button>
            <p className="lock">🔒 Mock payment. No real money moves.</p></div>
        </div>
      </div>
    </>
  )
}
