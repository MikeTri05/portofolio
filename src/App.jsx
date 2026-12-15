import { useCallback, useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import NotFound from './pages/NotFound.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'
import PauseMenu from './components/PauseMenu.jsx'
import { isSoundOn, playClick, SFX_SELECTOR } from './sfx.js'

export default function App() {
  const location = useLocation()
  const [loading, setLoading] = useState(() => !sessionStorage.getItem('khaa-loaded'))
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && !loading) setMenuOpen((o) => !o)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [loading])

  // Bunyi klik untuk elemen berbentuk tombol, hanya bila suara dinyalakan.
  // Listener ini di document, jadi berjalan SETELAH handler onClick React (React 18 menangani event di root).
  // Toggle Sound bergantung pada urutan ini: setelan sudah berubah saat dibaca di sini,
  // sehingga menyalakan suara berbunyi sekali dan mematikannya tidak berbunyi.
  // Handler tombol yang memanggil e.stopPropagation() akan membuat tombol itu senyap.
  useEffect(() => {
    const onClick = (e) => {
      if (isSoundOn() && e.target instanceof Element && e.target.closest(SFX_SELECTOR)) playClick()
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    if (location.hash) {
      const id = location.hash.slice(1)
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }))
    } else {
      window.scrollTo(0, 0)
    }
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
