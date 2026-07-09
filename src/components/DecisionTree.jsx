import { useState } from 'react'
import { DOWNLOADS, mailtoLink } from '../siteConfig.js'

export default function DecisionTree() {
  const [answer, setAnswer] = useState(null) // null | 'yes' | 'no'

  const pathAActive = answer === 'yes'
  const pathBActive = answer === 'no'
  const pathADimmed = answer === 'no'
  const pathBDimmed = answer === 'yes'

  return (
    <section
      id="what-you-do-now"
      style={{ background: 'var(--tc-linen)', borderTop: '0.5px solid var(--tc-border)' }}
    >
      <div className="tc-page py-2xl md:py-3xl">
        <p className="tc-subhead mb-md">What You Do Now</p>
        <h2 className="tc-h2 max-w-content mb-xl">
          Do you hold a valid EcoVadis scorecard issued within the last 12 months?
        </h2>

        <div className="flex gap-md mb-xl">
          <button
            type="button"
            className="tc-btn-primary"
            style={{ opacity: answer && !pathAActive ? 0.5 : 1 }}
            onClick={() => setAnswer('yes')}
            aria-pressed={pathAActive}
          >
            Yes
          </button>
          <button
            type="button"
            className="tc-btn-secondary"
            style={{ opacity: answer && !pathBActive ? 0.5 : 1 }}
            onClick={() => setAnswer('no')}
            aria-pressed={pathBActive}
          >
            No
          </button>
          {answer && (
            <button type="button" className="tc-label underline ml-md" onClick={() => setAnswer(null)}>
              Reset
            </button>
          )}
        </div>

        <div className="tc-grid-2">
          {/* Path A — EcoVadis */}
          <div
            className="tc-card-elevated transition-opacity duration-150"
            style={{
              opacity: pathADimmed ? 0.45 : 1,
              borderColor: pathAActive ? 'var(--tc-ink)' : undefined,
              borderWidth: pathAActive ? '1px' : '0.5px',
            }}
          >
            <p className="tc-label mb-sm">Path A</p>
            <h3 className="tc-h3 mb-sm">EcoVadis</h3>
            <p className="tc-body mb-lg">
              Submit or share your existing valid EcoVadis scorecard. You are exempt from the full
              assessment — validations are processed weekly.
            </p>
            <a
              className="tc-btn-primary"
              href={mailtoLink('EcoVadis Scorecard Submission — [Your Company Name]')}
            >
              Submit your scorecard
            </a>
          </div>

          {/* Path B — Full Assessment */}
          <div
            className="tc-card-elevated transition-opacity duration-150"
            style={{
              opacity: pathBDimmed ? 0.45 : 1,
              borderColor: pathBActive ? 'var(--tc-ink)' : undefined,
              borderWidth: pathBActive ? '1px' : '0.5px',
            }}
          >
            <p className="tc-label mb-sm">Path B</p>
            <h3 className="tc-h3 mb-sm">Full Assessment</h3>
            <p className="tc-body mb-lg">
              Download the questionnaire, complete it offline across our priority themes, and return it
              by email.
            </p>
            <div className="flex flex-wrap gap-md">
              <a className="tc-btn-primary" href={DOWNLOADS.questionnaire} download>
                Download the questionnaire
              </a>
              <a
                className="tc-btn-secondary"
                href={mailtoLink('Completed Supplier Sustainability Assessment — [Your Company Name]')}
              >
                Return completed file
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
