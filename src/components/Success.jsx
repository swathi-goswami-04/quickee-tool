import {fmt} from '../utils/format'
export default function Success({order: o, onDone}) {
  return (
    <>
      <div>
        <svg className="ck" viewBox="0 0 110 110" aria-hidden="true"><circle cx="55" cy="55" r="48" /><path d="M32 57l16 16 31-34" /></svg>
        <h1 style={{fontSize: 'clamp(56px,11vw,110px)', margin: '8px 0'}}>Order confirmed</h1><p>Thanks! Your salvage is on its way.</p>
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
