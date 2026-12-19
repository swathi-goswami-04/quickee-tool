import {PRODUCTS} from '../data/products'
import {COUPONS} from '../data/coupons'
import {fmt, fmtDate} from './format'

export const FREE_DELIVERY_ABOVE = 999
export const DELIVERY_FEE = 49

export const couponDiscount = (c, subtotal) => c.t === 'f' ? c.v : Math.min(Math.round(subtotal * c.v / 100), c.cap)

/** true when the coupon can be used, otherwise a human-readable reason */
export function couponStatus(c, subtotal) {
  if (new Date(c.x + 'T23:59:59') < new Date()) return 'Expired on ' + fmtDate(c.x)
  if (subtotal < c.min) return 'Add ' + fmt(c.min - subtotal) + ' more to unlock'
  return true
}

/** Single source of truth for every total shown on every screen. Pure function. */
export function computeTotals(bag, code) {
  let m = 0, s = 0
  bag.forEach(i => { const p = PRODUCTS[i.id]; m += p.m * i.q; s += p.p * i.q })
  const coupon = COUPONS.find(c => c.code === code)
  const couponValid = !coupon || couponStatus(coupon, s) === true
  const cd = coupon && couponValid ? couponDiscount(coupon, s) : 0
  const del = !s ? 0 : s > FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE
  return {m, s, disc: m - s, cd, del, pay: s - cd + del, couponValid}
}
