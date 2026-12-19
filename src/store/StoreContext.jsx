import {createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState} from 'react'
import {computeTotals} from '../utils/pricing'

const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)
const KEY = 'qk'
const MAX_QTY = 10

const load = () => {
  try { const d = JSON.parse(localStorage.getItem(KEY) || '{}'); return {bag: d.bag || [], coupon: d.coupon || null} }
  catch { return {bag: [], coupon: null} }
}
const bump = (i, d) => ({...i, q: Math.min(MAX_QTY, Math.max(1, i.q + d))})

function reducer(s, a) {
  switch (a.type) {
    case 'add': {
      const e = s.bag.find(i => i.id === a.id && i.v === a.v)
      return {...s, bag: e ? s.bag.map(i => i === e ? bump(i, 1) : i) : [...s.bag, {id: a.id, v: a.v, q: 1}]}
    }
    case 'qty': return {...s, bag: s.bag.map((i, k) => k === a.k ? bump(i, a.d) : i)}
    case 'remove': return {...s, bag: s.bag.filter((_, k) => k !== a.k)}
    case 'restore': { const b = [...s.bag]; b.splice(a.k, 0, a.item); return {...s, bag: b} }
    case 'variant': { // changing to a variant already in the bag merges the two lines
      const it = s.bag[a.k], rest = s.bag.filter((_, k) => k !== a.k), o = rest.find(i => i.id === it.id && i.v === a.v)
      return {...s, bag: o ? rest.map(i => i === o ? bump(i, it.q) : i) : s.bag.map((i, k) => k === a.k ? {...i, v: a.v} : i)}
    }
    case 'coupon': return {...s, coupon: a.code}
    case 'clear': return {bag: [], coupon: null}
    default: return s
  }
}

export function StoreProvider({children}) {
  const [state, dispatch] = useReducer(reducer, null, load)
  const [toastState, setToastState] = useState(null)
  const timer = useRef()
  const totals = useMemo(() => computeTotals(state.bag, state.coupon), [state])
  const count = state.bag.reduce((a, i) => a + i.q, 0)

  const toast = useCallback((msg, undo) => {
    setToastState({msg, undo}); clearTimeout(timer.current)
    timer.current = setTimeout(() => setToastState(null), undo ? 5000 : 2600)
  }, [])

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify({bag: state.bag, coupon: state.coupon})) } catch {} }, [state])
  useEffect(() => { // a coupon that stops qualifying is dropped, and the shopper is told
    if (state.coupon && !totals.couponValid) { dispatch({type: 'coupon', code: null}); toast('Coupon ' + state.coupon + ' was removed because the bag no longer qualifies.') }
  }, [state.coupon, totals.couponValid, toast])

  return <Ctx.Provider value={{bag: state.bag, coupon: state.coupon, dispatch, totals, count, toast, toastState, dismissToast: () => setToastState(null)}}>{children}</Ctx.Provider>
}
