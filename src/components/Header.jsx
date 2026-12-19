import {useStore} from '../store/StoreContext'
export default function Header({go}) {
  const {count} = useStore()
  return (
    <header><div className="hd">
      <button className="logo" onClick={() => go('list')} aria-label="Quickeee home">Quickeee</button>
      <button className="bagbtn" onClick={() => go('bag')} aria-label={`Bag, ${count} items`}>Bag <span>{count}</span></button>
    </div></header>
  )
}
