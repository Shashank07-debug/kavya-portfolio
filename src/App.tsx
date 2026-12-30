import React, { useCallback, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Preloader } from './components/Preloader/Preloader'
import { Navigation } from './components/Navigation/Navigation'
import { Footer } from './components/Footer/Footer'
import { CustomCursor } from './components/CustomCursor/CustomCursor'
import { Home } from './pages/Home/Home'
import { ProjectDetail } from './pages/Projects/ProjectDetail'
import { useLenis } from './hooks/useLenis'

export const App: React.FC = () => {
  const location = useLocation()
  const isDeepRoute = location.pathname.startsWith('/works/')
  const [loaded, setLoaded] = useState(isDeepRoute)

  useLenis(loaded)

  const handleLoaded = useCallback(() => {
    setLoaded(true)
  }, [])

  return (
    <div className="paper-grain min-h-screen bg-[#F7F3EC] text-[#1E1B18]">
      {!loaded && <Preloader onComplete={handleLoaded} />}
      <CustomCursor />
      <Navigation />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home ready={loaded} />} />
          <Route path="/works/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<Home ready={loaded} />} />
        </Routes>
      </AnimatePresence>

      <Footer />
    </div>
  )
}

export default App
