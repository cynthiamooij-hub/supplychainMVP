import { ArrowIcon } from './icons.jsx'

const steps = [
  {
    n: '01',
    label: 'Portal Launch',
    when: 'April 2026',
    body: 'The portal opens to all 500+ Tier 1 suppliers. Both routes are live.',
    critical: false,
  },
  {
    n: '02',
    label: 'Data Submission',
    when: 'Deadline 30 September 2026',
    body: '100% Tier 1 response target — submit your EcoVadis scorecard or completed assessment by this date.',
    critical: true,
  },
  {
    n: '03',
    label: 'Review & Scoring',
    when: 'Q4 2026',
    body: 'The Corporate reviews submissions and identifies gaps.',
    critical: false,
  },
  {
    n: '04',
    label: 'Partnership Plans',
    when: 'Q1 2027',
    body: 'Joint decarbonization and improvement plans agreed with prioritised suppliers.',
    critical: false,
  },
]

export default function Timeline() {
  return (
    <section style={{ borderTop: '0.5px solid var(--tc-border)' }}>
      <div className="tc-page py-2xl md:py-3xl">
        <p className="tc-subhead mb-md">What Happens Next</p>
        <h2 className="tc-h2 max-w-content mb-2xl">Programme Timeline</h2>

        <div className="tc-grid-4">
          {steps.map((step, i) => (
            <div key={step.n}>
              <div className={`tc-timeline-track${i < steps.length - 1 ? ' has-connector' : ''}`}>
                <span className={`tc-timeline-marker${step.critical ? ' is-critical' : ''}`} />
                {i === steps.length - 1 && <ArrowIcon className="tc-timeline-arrow" />}
              </div>
              <p className="tc-label mb-sm">{step.n}</p>
              <h3 className="tc-h3 mb-sm">{step.label}</h3>
              {step.critical ? (
                <div className="tc-lime-badge mb-sm">
                  <span>{step.when}</span>
                </div>
              ) : (
                <p className="tc-body-strong mb-sm">{step.when}</p>
              )}
              <p className="tc-body">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
