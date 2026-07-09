const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'var(--tc-ink)',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function NetworkIcon({ className, size = 28 }) {
  return (
    <svg {...base} width={size} height={size} className={className}>
      <rect x="2" y="10" width="4" height="4" />
      <rect x="10" y="2" width="4" height="4" />
      <rect x="10" y="18" width="4" height="4" />
      <rect x="18" y="10" width="4" height="4" />
      <line x1="6" y1="12" x2="10" y2="5.5" />
      <line x1="6" y1="12" x2="10" y2="18.5" />
      <line x1="14" y1="5.5" x2="18" y2="11" />
      <line x1="14" y1="18.5" x2="18" y2="13" />
    </svg>
  )
}

export function TargetIcon({ className, size = 28 }) {
  return (
    <svg {...base} width={size} height={size} className={className}>
      <rect x="2" y="2" width="20" height="20" />
      <rect x="7" y="7" width="10" height="10" />
      <rect x="11" y="11" width="2" height="2" />
    </svg>
  )
}

export function DocumentIcon({ className, size = 28 }) {
  return (
    <svg {...base} width={size} height={size} className={className}>
      <rect x="5" y="2" width="14" height="20" />
      <line x1="8" y1="7" x2="16" y2="7" />
      <line x1="8" y1="11" x2="16" y2="11" />
      <line x1="8" y1="15" x2="13" y2="15" />
    </svg>
  )
}

export function PartnershipIcon({ className, size = 28 }) {
  return (
    <svg {...base} width={size} height={size} className={className}>
      <rect x="3" y="6" width="12" height="12" />
      <rect x="9" y="6" width="12" height="12" />
    </svg>
  )
}

export function ArrowIcon({ className }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="var(--tc-stone)"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M2 2 L9 6 L2 10" />
    </svg>
  )
}
