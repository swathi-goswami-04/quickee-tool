import {useCallback, useRef, useState} from 'react'
import {StoreProvider, useStore} from './store/StoreContext'
import Header from './components/Header'
import ProductList from './components/ProductList'
import Bag from './components/Bag'
import Coupons from './components/Coupons'
import Checkout from './components/Checkout'
import Success from './components/Success'
import Toast from './components/Toast'
import Welcome from './components/Welcome'

function Screens() {
  const {dispatch} = useStore()
  const [view, setView] = useState('list'), [order, setOrder] = useState(null)
  const [stage, setStage] = useState('show') // 'show' = welcome page, 'reveal' = fading out, 'gone'
  const entered = useRef(false)
  const enter = useCallback(() => { if (entered.current) return; entered.current = true; setStage('reveal'); setTimeout(() => setStage('gone'), 800) }, [])
  const go = v => { setView(v); window.scrollTo(0, 0) }
  const paid = o => { setOrder(o); go('succ') }
  const done = () => { dispatch({type: 'clear'}); setOrder(null); go('list') } // bag clears only when the shopper continues
  return (
    <>
      {stage !== 'show' && <>
      <Header view={view} go={go} />
      <main className="wrap" key={view}>
        {view === 'list' && <ProductList />}
        {view === 'bag' && <Bag go={go} />}
        {view === 'cp' && <Coupons go={go} />}
        {view === 'co' && <Checkout go={go} onPaid={paid} />}
        {view === 'succ' && order && <Success order={order} onDone={done} />}
      </main>
      <Toast />
      </>}
      {stage !== 'gone' && <Welcome out={stage === 'reveal'} onEnter={enter} />}
    </>
  )
}
export default function App() { return <StoreProvider><Screens /></StoreProvider> }
