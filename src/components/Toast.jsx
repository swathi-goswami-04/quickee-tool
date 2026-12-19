import {useStore} from '../store/StoreContext'
export default function Toast() {
  const {toastState, dismissToast} = useStore()
  return (
    <div id="toast" role="status" aria-live="polite" style={{display: toastState ? 'block' : 'none'}}>
      {toastState?.msg}{' '}
      {toastState?.undo && <button className="lnk" style={{color: 'var(--hot)'}} onClick={() => { toastState.undo(); dismissToast() }}>Undo</button>}
    </div>
  )
}
