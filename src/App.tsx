import { FloatingHearts } from './components/FloatingHearts'
import { GuestPage } from './pages/GuestPage'
import { useWeddingData } from './hooks/useWeddingData'

export const App = () => {
  const wedding = useWeddingData()

  return (
    <div className="min-h-screen overflow-x-hidden">
      <FloatingHearts />
      <GuestPage data={wedding.data} />
    </div>
  )
}
