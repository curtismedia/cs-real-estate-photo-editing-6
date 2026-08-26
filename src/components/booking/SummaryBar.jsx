import { useBooking } from '../../context/BookingContext'
import { formatAmount } from '../../data/pricing'
import { TOTAL_FREE_TEST_CREDITS } from '../../data/freeTestConfig'
import './booking.css'

export default function SummaryBar({ onBack, onNext, nextLabel = 'Continue', canBack, canNext = true }) {
  const { total, freeTest, freeTestCredits } = useBooking()

  const label = freeTest
    ? 'Test capacity'
    : total.variable
      ? 'Estimated total'
      : 'Project total'

  // No fake dollar totals for a free test — show the real capacity instead.
  const amount = freeTest
    ? `${freeTestCredits.used} / ${TOTAL_FREE_TEST_CREDITS}`
    : formatAmount(total.min, total.max)

  return (
    <div className="summary-bar">
      <div className="container summary-bar__inner">
        <div className="summary-bar__total">
          <span className="label">{label}</span>
          <span className="summary-bar__amount serif">{amount}</span>
        </div>
        <div className="summary-bar__actions">
          {canBack && (
            <button className="link" onClick={onBack}>
              <span className="arrow" aria-hidden="true">←</span> Back
            </button>
          )}
          <button className="btn btn--solid" onClick={onNext} disabled={!canNext}>
            {nextLabel} <span className="arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  )
}
