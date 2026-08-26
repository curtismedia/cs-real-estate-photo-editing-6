import { useLocation, useNavigate } from 'react-router-dom'
import { cta } from '../../data/siteData'
import './StickyFreeTestCTA.css'

/**
 * Mobile-only sticky Free Test CTA.
 *
 * Destination: the /free-test route, which mounts BookingProvider with
 * initialMode="free-test" — so tapping this lands the customer directly in the
 * Free Test booking flow with Free Test already selected. They never have to
 * pick "Paid Project" first.
 *
 * Hidden while the mobile navigation is open (`hidden` prop) and on the
 * booking / free-test routes themselves, where the wizard's own summary bar
 * already occupies the bottom of the screen.
 */
export default function StickyFreeTestCTA({ hidden = false }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const target = cta.primary.to // '/free-test'
  const onWizard = pathname === target || pathname === '/book'

  const go = () => {
    if (pathname === target) {
      // Already here — just bring the flow back into view.
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    navigate(target)
  }

  return (
    <div
      className={`sticky-cta ${hidden || onWizard ? 'is-hidden' : ''}`}
      aria-hidden={hidden || onWizard}
    >
      <button
        type="button"
        className="sticky-cta__btn"
        onClick={go}
        tabIndex={hidden || onWizard ? -1 : 0}
      >
        <span className="sticky-cta__label">Get up to 10 free edits</span>
        <span className="arrow" aria-hidden="true">→</span>
      </button>
    </div>
  )
}
