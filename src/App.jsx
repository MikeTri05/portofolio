import { useCallback, useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import NotFound from './pages/NotFound.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'
import PauseMenu from './components/PauseMenu.jsx'

export default function App() {
  const location = useLocation()
  const [loading, setLoading] = useState(() => !sessionStorage.getItem('khaa-loaded'))
  const [menuOpen, setMenuOpen] = useState(false)

  // Esc membuka/menutup menu jeda
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && !loading) setMenuOpen((o) => !o)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [loading])

  // Pindah halaman: ke atas, atau ke bagian yang dituju (#misi, dst.)
  useEffect(() => {
    setMenuOpen(false)
    if (location.hash) {
      const id = location.hash.slice(1)
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }))
    } else {
      window.scrollTo(0, 0)
    }
    // location.key ikut dipantau supaya klik link ke bagian yang sama tetap menggulir
  }, [location.pathname, location.hash, location.key])

  const finishLoading = useCallback(() => {
    sessionStorage.setItem('khaa-loaded', '1')
    setLoading(false)
  }, [])

  return (
    <>
      {loading && <LoadingScreen onDone={finishLoading} />} 
      <PauseMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <Routes>
        <Route path="/" element={<Home onMenu={() => setMenuOpen(true)} />} />
        <Route path="/missions/:slug" element={<ProjectDetail onMenu={() => setMenuOpen(true)} />} />
        <Route path="*" element={<NotFound onMenu={() => setMenuOpen(true)} />} />
      </Routes>
    </>
  )
}
