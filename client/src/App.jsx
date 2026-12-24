import { useEffect } from 'react'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import AppRoutes from './routes/AppRoutes.jsx'
import FloatingWhatsApp from './components/layout/FloatingWhatsApp.jsx'
import ScrollToTop from './components/layout/ScrollToTop.jsx'

// Navbar and Footer are persistent across every route.
// Page content itself is rendered by AppRoutes.
function App() {
  useEffect(() => {
    const loader = document.getElementById('site-loader')
    if (!loader) return undefined

    const minimumVisibleMs = 1600
    const fadeOutMs = 650
    const remainingVisibleMs = Math.max(0, minimumVisibleMs - window.performance.now())
    let fadeTimeoutId

    const startFade = () => {
      loader.classList.add('site-loader--ready')
      fadeTimeoutId = window.setTimeout(() => loader.remove(), fadeOutMs)
    }

    const minimumVisibilityTimeoutId = window.setTimeout(startFade, remainingVisibleMs)
    return () => {
      window.clearTimeout(minimumVisibilityTimeoutId)
      window.clearTimeout(fadeTimeoutId)
    }
  }, [])

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <AppRoutes />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

export default App
