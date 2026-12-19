import {useStore} from '../store/StoreContext'

const NAV = [['list', 'Home'], ['shop', 'Shop'], ['cp', 'Offers']]
export const scrollToShop = () => setTimeout(() => document.getElementById('shop')?.scrollIntoView({behavior: 'smooth'}), 60)

export default function Header({view, go}) {
  const {count} = useStore()
  const nav = k => k === 'shop' ? (go('list'), scrollToShop()) : go(k)
  return (
    <header><div className="hd">
      <button className="logo" onClick={() => go('list')} aria-label="Quickeee home">Quick<em>eee</em></button>
      <nav aria-label="Main">
        {NAV.map(([k, l]) => <button key={k} className={'nl' + (view === k ? ' on' : '')} aria-current={view === k ? 'page' : undefined} onClick={() => nav(k)}>{l}</button>)}
      </nav>
      <button className="bagbtn" onClick={() => go('bag')} aria-label={`Bag, ${count} items`}>
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 3h3l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 7H6" /><circle cx="9" cy="19.5" r="1.4" /><circle cx="17" cy="19.5" r="1.4" /></svg>
        <span>{count}</span>
      </button>
    </div></header>
  )
}
