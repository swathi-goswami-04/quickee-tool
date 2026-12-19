export const reduceMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/** A dot flies from `fromEl` into the header bag button, then the bag count bumps. */
export function flyToBag(fromEl, color = 'var(--ac)') {
  const to = document.querySelector('.bagbtn')
  if (!fromEl || !to || reduceMotion()) return
  const a = fromEl.getBoundingClientRect(), b = to.getBoundingClientRect()
  const d = document.createElement('div')
  Object.assign(d.style, {position: 'fixed', left: a.left + a.width / 2 - 14 + 'px', top: a.top + a.height / 2 - 14 + 'px', width: '28px', height: '28px', borderRadius: '50%', background: color, zIndex: 60, pointerEvents: 'none'})
  document.body.appendChild(d)
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2)
  d.animate([{transform: 'translate(0,0) scale(1)'}, {transform: `translate(${dx * 0.5}px,${dy * 0.5 - 60}px) scale(1.2)`, offset: 0.4}, {transform: `translate(${dx}px,${dy}px) scale(.3)`, opacity: 0.7}], {duration: 700, easing: 'cubic-bezier(.4,0,.6,1)'})
    .onfinish = () => { d.remove(); to.classList.remove('bump'); void to.offsetWidth; to.classList.add('bump') }
}
