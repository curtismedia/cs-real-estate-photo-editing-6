import { useEffect, useState } from 'react'
import { Routes, Route, useLocation, Link } from 'react-router-dom'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import StickyFreeTestCTA from './components/StickyFreeTestCTA/StickyFreeTestCTA'
import Home from './pages/Home/Home'
import Work from './pages/Work/Work'
import Services from './pages/Services/Services'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import FreeTest from './pages/FreeTest/FreeTest'
import Booking from './pages/Booking/Booking'

// Routes that use the minimal wizard header (no global Header/Footer)
const BARE_ROUTES = ['/free-test', '/book']

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function NotFound() {
  return (
    <section className="page-intro" style={{ minHeight: '60vh' }}>
      <div className="container">
        <span className="label">404</span>
        <h1 className="display page-intro__title">Page not found.</h1>
        <Link to="/" className="btn">Back to home <span className="arrow" aria-hidden="true">→</span></Link>
      </div>
    </section>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const bare = BARE_ROUTES.includes(pathname)

  /**
   * Mobile navigation state lives here, not inside Header, so the sticky Free
   * Test CTA can hide itself while the menu is open — the navigation always
   * takes priority.
   */
  const [menuOpen, setMenuOpen] = useState(false)

  // Any route change closes the menu, whichever component triggered it.
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Reserve footer space only while the sticky CTA is actually mounted.
  useEffect(() => {
    document.body.classList.toggle('has-sticky-cta', !bare)
    return () => document.body.classList.remove('has-sticky-cta')
  }, [bare])

  return (
    <>
      <ScrollToTop />
      {!bare && <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />}
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/free-test" element={<FreeTest />} />
          <Route path="/book" element={<Booking />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!bare && <Footer />}
      {!bare && <StickyFreeTestCTA hidden={menuOpen} />}
    </>
  )
}
