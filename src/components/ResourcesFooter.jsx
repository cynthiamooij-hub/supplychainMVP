import Logo from './Logo.jsx'
import { DOWNLOADS, mailtoLink } from '../siteConfig.js'

const resources = [
  {
    label: 'Supplier Code of Conduct',
    href: DOWNLOADS.codeOfConduct,
    download: true,
  },
  {
    label: 'Global Environmental Policy',
    href: DOWNLOADS.environmentalPolicy,
    download: true,
  },
  {
    label: 'EHS help desk',
    href: mailtoLink('EHS Help Desk — Supplier Enquiry'),
    download: false,
  },
]

export default function ResourcesFooter() {
  return (
    <>
      <section style={{ borderTop: '0.5px solid var(--tc-border)' }}>
        <div className="tc-page py-2xl md:py-3xl">
          <p className="tc-subhead mb-lg">Resources</p>
          <div className="tc-grid-3">
            {resources.map((r) => (
              <a
                key={r.label}
                href={r.href}
                download={r.download || undefined}
                className="tc-card flex items-center justify-between"
              >
                <span className="tc-body-strong">{r.label}</span>
                <span className="tc-label">{r.download ? 'Download' : 'Email'}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer style={{ background: 'var(--tc-ink)' }} className="py-xl">
        <div className="tc-page flex flex-col md:flex-row md:items-center md:justify-between gap-md">
          <Logo variant="dark" size="sm" />
          <p className="tc-label" style={{ color: 'var(--tc-stone)', maxWidth: 520 }}>
            This portal and any information you submit through it are treated as confidential business
            information between you and The Corporate. © 2026 The Corporate. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  )
}
