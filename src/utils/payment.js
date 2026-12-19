export const brand = n => /^4/.test(n) ? 'Visa' : /^(5[1-5]|2[2-7])/.test(n) ? 'Mastercard' : /^(60|65|81|82|508)/.test(n) ? 'RuPay' : ''
export const COD_LIMIT = 5000

/** Returns {ok, msg}. msg stays empty until the shopper has typed something wrong. */
export function validatePayment(method, f, payable) {
  if (method === 'upi') {
    if (f.app) return {ok: true, msg: ''}
    const u = f.upi || ''
    if (!u) return {ok: false, msg: ''}
    return /^[\w.\-]{2,}@[a-z]{2,}$/i.test(u) ? {ok: true, msg: ''} : {ok: false, msg: 'Enter a valid UPI ID, like name@bank'}
  }
  if (method === 'card') {
    const n = (f.cn || '').replace(/\s/g, ''), e = f.ex || ''
    if (n.length < 16) return {ok: false, msg: n ? 'Card number needs 16 digits' : ''}
    const m = +e.slice(0, 2), y = 2000 + +e.slice(3, 5)
    if (!/^\d\d\/\d\d$/.test(e) || m < 1 || m > 12 || new Date(y, m) <= new Date()) return {ok: false, msg: e ? 'Enter a valid, unexpired date as MM/YY' : ''}
    if ((f.cv || '').length < 3) return {ok: false, msg: f.cv ? 'CVV is 3 digits' : ''}
    if ((f.nm || '').trim().length < 2) return {ok: false, msg: ''}
    return {ok: true, msg: ''}
  }
  if (method === 'nb') return {ok: !!f.bank, msg: ''}
  return payable < COD_LIMIT ? {ok: true, msg: ''} : {ok: false, msg: 'Cash on delivery is only for orders under ₹5,000'}
}
