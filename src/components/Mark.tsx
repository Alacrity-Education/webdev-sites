import React from 'react'

/** The clinic's sign, redrawn from its banner: a green cross with the bowl and snake in red. */
export const Mark: React.FC<{ size?: number }> = ({ size = 52 }) => (
  <svg aria-hidden="true" className="mark" height={size} viewBox="0 0 48 48" width={size}>
    <path d="M17 7h14v11h11v14H31v11H17V32H6V18h11z" fill="var(--mid)" />
    <g fill="none" stroke="var(--accent)" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 13v24" strokeWidth="1.8" />
      <path d="M15.500 13h17c-1.200 4-4.200 6-8.500 6s-7.300-2-8.500-6z" fill="#fff" strokeWidth="1.8" />
      <path d="M18 38.500h12" strokeWidth="2.200" />
      <path d="M29 9.500c-1-3.500-8-4-8.500-.5-.3 2.500 3 3 5 4M24 20c5 .5 6.500 4.500 0 6s-5 5 0 5.500 4 3.800-1 4.300" strokeWidth="2.200" />
    </g>
  </svg>
)

/** The same cross, plain: a bullet, or the place of a missing portrait. */
export const Cross: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 48 48">
    <path d="M17 6h14v11h11v14H31v11H17V31H6V17h11z" fill="currentColor" />
  </svg>
)
