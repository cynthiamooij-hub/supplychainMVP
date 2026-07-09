import Logo from './Logo.jsx'

const stats = [
  { value: '690,000', label: 'tCO2e total footprint (2023)' },
  { value: '71%', label: 'of it in Scope 3 — our value chain' },
  { value: '2045', label: 'net-zero target year' },
  { value: '500+', label: 'Tier 1 suppliers' },
]

export default function Hero() {
  return (
    <header className="tc-page pt-lg pb-2xl md:pt-2xl">
      <Logo />

      <div className="mt-3xl max-w-content">
        <p className="tc-subhead mb-md">2026 Supplier Engagement Programme</p>
        <h1 className="tc-h1 mb-lg">Supplier Sustainability Portal</h1>
        <p className="tc-body" style={{ maxWidth: 620 }}>
          The Corporate is asking its Tier 1 suppliers for one thing: visibility. This page explains why,
          and routes you to the right next step in a single question.
        </p>
      </div>

      <div className="tc-grid-4 mt-2xl">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={i === 0 ? 'pl-0' : 'md:pl-lg'}
            style={i === 0 ? {} : { borderLeft: '0.5px solid var(--tc-border)' }}
          >
            <div className="tc-h1" style={{ fontSize: 40 }}>
              {stat.value}
            </div>
            <p className="tc-label mt-sm">{stat.label}</p>
          </div>
        ))}
      </div>
    </header>
  )
}
