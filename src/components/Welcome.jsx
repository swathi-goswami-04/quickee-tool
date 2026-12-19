import {useEffect} from 'react'

// First screen: project name + image + a Continue button. Waits for the visitor (click or Enter).
export default function Welcome({out, onEnter}) {
  useEffect(() => {
    const k = e => e.key === 'Enter' && onEnter()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onEnter])
  return (
    <div className={'wc' + (out ? ' out' : '')} role="dialog" aria-label="Welcome to Quickeee">
      <div className="wc-card">
        <div className="wc-copy">
          <svg className="wc-mark" viewBox="0 0 120 120" aria-hidden="true">
            <g className="ring"><ellipse cx="60" cy="60" rx="54" ry="19" transform="rotate(-20 60 60)" style={{fill: 'none', stroke: 'var(--ink)', strokeWidth: 3}} /><circle cx="110" cy="42" r="7" style={{fill: '#ffc83d'}} /></g>
            <circle cx="60" cy="60" r="27" style={{fill: 'var(--ac)'}} /><circle cx="69" cy="51" r="22" style={{fill: '#fff', opacity: 0.3}} />
          </svg>
          <p className="eyebrow">Welcome to</p>
          <div className="wc-name">Quick<em>eee</em></div>
          <p className="wc-tag">Space junk, sorted and shipped. Bright little finds, picked up, cleaned and sent to your door.</p>
          <button className="cta" onClick={onEnter} autoFocus>
            <span>Continue</span>
            <span className="arr" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
          </button>
          <p className="wc-hint">or press Enter</p>
        </div>
        <div className="wc-img" role="img" aria-label="Pastel paper shopping bags tipping out of a toy shopping cart" />
      </div>
    </div>
  )
}
