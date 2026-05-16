export default function SVGIcons() {
  return null // All SVG functions exported below
}

export const SVGKey = ({ color = 'gold' }) => {
  let c = '#f59e42' // gold
  if (color === 'red') c = '#ef4444'
  if (color === 'purple') c = '#a78bfa'

  return (
    <svg width="32" height="32" viewBox="0 0 32 32">
      <circle cx="10" cy="16" r="6" fill={c} stroke="#fff" strokeWidth="2" />
      <rect x="16" y="14" width="12" height="4" rx="2" fill={c} stroke="#fff" strokeWidth="2" />
      <rect x="24" y="12" width="2" height="8" rx="1" fill="#fff" />
    </svg>
  )
}

export const SVGServer = () => (
  <svg width="32" height="32" viewBox="0 0 32 32">
    <rect x="4" y="8" width="24" height="16" rx="4" fill="currentColor" />
    <rect x="8" y="12" width="16" height="2" fill="#fff" />
    <rect x="8" y="16" width="10" height="2" fill="#fff" />
  </svg>
)

export const SVGCA = () => (
  <svg width="32" height="32" viewBox="0 0 32 32">
    <circle cx="16" cy="16" r="14" fill="currentColor" />
    <text x="16" y="22" textAnchor="middle" fontSize="16" fill="#fff" fontFamily="Arial">
      CA
    </text>
  </svg>
)

export const SVGClient = () => (
  <svg width="32" height="32" viewBox="0 0 32 32">
    <rect x="6" y="10" width="20" height="12" rx="4" fill="currentColor" />
    <circle cx="16" cy="26" r="3" fill="currentColor" />
  </svg>
)

export const SVGCSR = () => (
  <svg width="48" height="48" viewBox="0 0 48 48">
    <rect x="6" y="6" width="36" height="36" rx="6" fill="#6366f1" opacity="0.12" />
    <rect x="10" y="10" width="28" height="28" rx="4" fill="#6366f1" />
    <rect x="14" y="16" width="20" height="4" rx="2" fill="#fff" />
    <rect x="14" y="24" width="16" height="3" rx="1.5" fill="#fff" />
    <rect x="14" y="30" width="10" height="3" rx="1.5" fill="#fff" />
  </svg>
)

export const SVGHash = () => (
  <svg width="32" height="32" viewBox="0 0 32 32">
    <rect x="4" y="12" width="24" height="8" rx="4" fill="#a78bfa" />
    <text x="16" y="22" textAnchor="middle" fontSize="14" fill="#fff" fontFamily="Arial">
      H
    </text>
  </svg>
)

export const SVGSign = () => (
  <svg width="32" height="32" viewBox="0 0 32 32">
    <ellipse cx="16" cy="16" rx="12" ry="8" fill="#a78bfa" />
    <path d="M8 20 Q16 10 24 20" stroke="#fff" strokeWidth="2" fill="none" />
  </svg>
)

export const SVGCert = () => (
  <svg width="40" height="48" viewBox="0 0 40 48">
    <rect x="4" y="4" width="32" height="40" rx="6" fill="#3b82f6" />
    <rect x="8" y="12" width="24" height="4" rx="2" fill="#fff" />
    <rect x="8" y="20" width="18" height="3" rx="1.5" fill="#fff" />
    <rect x="8" y="26" width="12" height="3" rx="1.5" fill="#fff" />
    <circle cx="32" cy="40" r="6" fill="#a78bfa" stroke="#fff" strokeWidth="2" />
    <text x="32" y="44" textAnchor="middle" fontSize="10" fill="#fff" fontFamily="Arial">
      CA
    </text>
  </svg>
)
