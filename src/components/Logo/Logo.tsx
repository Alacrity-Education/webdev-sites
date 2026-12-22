import React from 'react'

/** A cabin roof with a horseshoe under it. The horseshoe is the one in the centre's own header. */
export const Mark: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 64 60" aria-hidden="true">
    <path d="M32 0 64 60H0Z" fill="var(--mark, #8a2c1f)" />
    <path
      d="M25.5 52.5C19 42 23 29 32 29s13 13 6.500 23.500"
      fill="none"
      stroke="var(--mark-ink, #fff)"
      strokeWidth="5.500"
      strokeLinecap="square"
    />
  </svg>
)

export const Logo: React.FC = () => (
  <span className="logo">
    <Mark />
    <span>
      Centrul de Echitație
      <span className="logo__place">Poiana Brașov</span>
    </span>
  </span>
)
