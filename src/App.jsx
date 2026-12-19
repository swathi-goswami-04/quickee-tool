import {useState} from 'react'
import {StoreProvider, useStore} from './store/StoreContext'
import Header from './components/Header'
import ProductList from './components/ProductList'
import Bag from './components/Bag'
import Coupons from './components/Coupons'
import Checkout from './components/Checkout'
import Success from './components/Success'
import Toast from './components/Toast'

function Screens() {
  const {dispatch} = useStore()
  const [view, setView] = useState('list'), [order, setOrder] = useState(null)
  const go = v => { setView(v); window.scrollTo(0, 0) }
  const paid = o => { setOrder(o); go('succ') }
  const done = () => { dispatch({type: 'clear'}); setOrder(null); go('list') } // bag clears only when the shopper continues
  return (
    <>
      <Header go={go} />
      <main className="wrap">
        {view === 'list' && <ProductList />}
        {view === 'bag' && <Bag go={go} />}
        {view === 'cp' && <Coupons go={go} />}
        {view === 'co' && <Checkout go={go} onPaid={paid} />}
        {view === 'succ' && order && <Success order={order} onDone={done} />}
      </main>
      <Toast />
    </>
  )
}
export default function App() { return <StoreProvider><Screens /></StoreProvider> }
