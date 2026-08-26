import { useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { brand, nav, cta } from '../../data/siteData'
import { useScrolled } from '../../hooks/useScrolled'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'
import './Header.css'

/**
 * `menuOpen` / `setMenuOpen` are owned by App so the sticky Free Test CTA can
 * step out of the way while the navigation is open.
 *
 * IMPORTANT — the mobile menu is rendered as a SIBLING of <header>, not inside
 * it. `.site-header--solid` uses `backdrop-filter`, which makes the header the
 * containing block for any `position: fixed` descendant. When the menu lived
 * inside the header, `inset: 0` resolved to the 84px header strip instead of
 * the viewport, so the panel had no background over the page and the hero
 * showed straight through the links. Keeping it outside fixes that at the
 * source rather than papering over it.
 */
export default function Header({ menuOpen = false, setMenuOpen = () => {} }) {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const scrolled = useScrolled(60)

  useBodyScrollLock(menuOpen)

  // Close menu on route change (also restores body scroll via the hook).
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, setMenuOpen])

  // Safety net: if the header unmounts while the menu is open, make sure the
  // page can still scroll.
  useEffect(() => () => setMenuOpen(false), [setMenuOpen])

  // ESC closes menu
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen, setMenuOpen])

  const overHero = isHome && !scrolled && !menuOpen

  return (
    <>
      <header className={`site-header ${overHero ? 'site-header--over' : 'site-header--solid'}`}>
        <div className="site-header__inner container">
          <Link to="/" className="logo" aria-label={`${brand.name} — home`}>
            <span className="logo__mark">CS</span>
            <span className="logo__word">Real Estate Editing</span>
          </Link>

          <nav className="site-nav" aria-label="Primary">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `site-nav__link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-header__actions">
            <Link to={cta.primary.to} className="btn site-header__cta">
              <span className="site-header__cta-full">{cta.primary.label}</span>
              <span className="site-header__cta-short">{cta.primary.shortLabel}</span>
              <span className="arrow" aria-hidden="true">→</span>
            </Link>

            <button
              className="menu-toggle"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile fullscreen menu — sibling of the header, above everything. */}
      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
        {...(menuOpen ? { role: 'dialog', 'aria-modal': true, 'aria-label': 'Menu' } : {})}
      >
        <div className="mobile-menu__bar container">
          <Link to="/" className="logo mobile-menu__logo" onClick={() => setMenuOpen(false)}>
            <span className="logo__mark">CS</span>
          </Link>
          <button
            className="mobile-menu__close"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="mobile-menu__body container">
          <nav className="mobile-menu__nav" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="mobile-menu__link"
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? 0 : -1}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mobile-menu__footer">
            <Link
              to={cta.primary.to}
              className="btn btn--solid btn--block"
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
            >
              {cta.primary.label}
              <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
