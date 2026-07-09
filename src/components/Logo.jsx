export default function Logo({ variant = 'light', size = 'md' }) {
  const isDark = variant === 'dark'
  const boxSize = size === 'sm' ? 24 : 28
  const wordmarkColor = isDark ? '#F2F2F2' : '#000000'

  return (
    <div className="flex items-center gap-3">
      <div
        style={{ width: boxSize, height: boxSize, background: '#000000' }}
        className="flex items-center justify-center shrink-0"
      >
        <span style={{ color: '#F2F2F2', fontFamily: 'var(--tc-font-body)', fontWeight: 500, fontSize: boxSize * 0.55 }}>
          C
        </span>
      </div>
      <span
        style={{
          color: wordmarkColor,
          fontFamily: 'var(--tc-font-body)',
          fontWeight: 300,
          letterSpacing: '0.12em',
          fontSize: 13,
        }}
        className="uppercase"
      >
        The Corporate
      </span>
    </div>
  )
}
