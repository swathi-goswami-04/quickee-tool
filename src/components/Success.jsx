import {fmt} from '../utils/format'
const COLS = ['#ff7aa8', '#ffd84d', '#5fd6a0', '#6ec6f0']
const BURST = Array.from({length: 26}, (_, k) => { const a = k * 2.399, d = 70 + (k % 5) * 22; return {x: Math.cos(a) * d, y: Math.sin(a) * d, c: COLS[k % 4]} })
export default function Success({order: o, onDone}) {
  return (
    <>
      <div>
        <div className="burst">{BURST.map((b, k) => <i key={k} style={{'--x': b.x + 'px', '--y': b.y + 'px', background: b.c}} />)}<svg className="ck" viewBox="0 0 110 110" aria-hidden="true"><circle cx="55" cy="55" r="48" /><path d="M32 57l16 16 31-34" /></svg></div>
        <h1 style={{fontSize: 'clamp(40px,8vw,80px)', margin: '8px 0'}}>Order confirmed</h1><p>Thanks! Your salvage is on its way.</p>
      </div>
      <div className="box sum" style={{maxWidth: 560, margin: '20px 0'}}>
        <div><span>Order ID</span><b>{o.id}</b></div><div><span>Amount paid</span><b>{fmt(o.amt)}</b></div>
        <div><span>Payment method</span><b>{o.m}</b></div><div><span>Placed on</span><b>{o.dt}</b></div><div><span>Estimated delivery</span><b>{o.eta}</b></div>
        <hr />{o.items.map(i => <div key={i}><span>{i}</span></div>)}
      </div>
      <p ><button className="btn" onClick={onDone}>Continue shopping</button></p>
    </>
  )
}
