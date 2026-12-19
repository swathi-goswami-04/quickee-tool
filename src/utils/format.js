export const fmt = n => '₹' + n.toLocaleString('en-IN')
export const fmtDate = (iso, o = {day:'numeric', month:'short', year:'numeric'}) => new Date(iso).toLocaleDateString('en-IN', o)
