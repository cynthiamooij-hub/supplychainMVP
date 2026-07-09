import { NetworkIcon, TargetIcon, DocumentIcon, PartnershipIcon } from './icons.jsx'

const points = [
  {
    icon: NetworkIcon,
    title: 'Where the footprint sits',
    body: 'Most of what The Corporate emits does not happen inside our own plants. It happens upstream, in the value chain our suppliers run. Supplier decarbonization is the single largest lever we hold — and today, the one we can see the least.',
  },
  {
    icon: TargetIcon,
    title: 'A shared net-zero ambition',
    body: 'The Corporate has committed to net-zero across the full value chain by 2045. That commitment only holds if our suppliers are moving with us. This programme is the start of that shared journey.',
  },
  {
    icon: DocumentIcon,
    title: 'Reporting readiness',
    body: "From the 2026 reporting cycle, The Corporate is required to report on value-chain sustainability performance. We cannot report what we cannot see — supplier data is what makes that reporting possible.",
  },
  {
    icon: PartnershipIcon,
    title: 'A partnership, not an audit',
    body: 'This is the beginning of a working relationship, not a one-off compliance exercise. Suppliers who engage early and perform well earn preferential standing with The Corporate.',
  },
]

export default function WhySection() {
  return (
    <section style={{ background: 'var(--tc-linen)', borderTop: '0.5px solid var(--tc-border)' }}>
      <div className="tc-page py-2xl md:py-3xl">
        <p className="tc-subhead mb-md">Why We're Asking</p>
        <h2 className="tc-h2 max-w-content mb-xl">
          Your data closes the gap between our ambition and our visibility.
        </h2>

        <div className="tc-why-grid">
          {points.map((point) => {
            const Icon = point.icon
            return (
              <div key={point.title}>
                <Icon className="mb-md" />
                <h3 className="tc-h3 mb-sm">{point.title}</h3>
                <p className="tc-body">{point.body}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
