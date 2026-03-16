import { useState } from 'react'
import TopBar from './components/TopBar'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import Patients from './pages/Patients'
import Plans from './pages/Plans'
import Analytics from './pages/Analytics'
import Products from './pages/Products'
import CareMode from './pages/CareMode'

export default function App() {
  const [page, setPage] = useState('home')
  const [history, setHistory] = useState(['home'])
  const [drawerOpen, setDrawerOpen] = useState(false)

  const navigate = (target, opts = {}) => {
    setPage(target)
    setHistory(prev => [...prev, target])
    setDrawerOpen(opts.drawer || false)
  }

  const goBack = () => {
    if (history.length > 1) {
      const newHistory = history.slice(0, -1)
      setHistory(newHistory)
      setPage(newHistory[newHistory.length - 1])
      setDrawerOpen(false)
    }
  }

  const renderPage = () => {
    switch (page) {
      case 'home':      return <Home navigate={navigate} />
      case 'patients':  return <Patients navigate={navigate} />
      case 'plans':     return <Plans navigate={navigate} />
      case 'analytics': return <Analytics navigate={navigate} />
      case 'products':  return <Products navigate={navigate} drawerOpen={drawerOpen} setDrawerOpen={setDrawerOpen} />
      case 'my-tools':  return <Home navigate={navigate} />
      case 'caremode':  return <CareMode navigate={navigate} />
      case 'settings':  return <Home navigate={navigate} />
      default:          return <Home navigate={navigate} />
    }
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <TopBar navigate={navigate} page={page} onBack={goBack} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar page={page} navigate={navigate} />
        <main className="flex-1 overflow-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  )
}
