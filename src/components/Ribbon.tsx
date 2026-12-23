import React from 'react'

/** The logo's band of parallel lines: it comes down from the left and runs on level. */
export const Ribbon: React.FC = () => (
  <svg aria-hidden="true" className="ribbon" fill="none" height="220" viewBox="0 0 520 220" width="520">
    {Array.from({ length: 8 }, (_, i) => {
      const y = 104 + i * 13
      const r = 150 - i * 13
      // Slope 1:1 for 45 degrees; the bend is an arc whose radius shrinks line by line, so the gaps stay equal.
      const x0 = 250 - r * Math.sin(Math.PI / 4)
      const y0 = y - r * (1 - Math.cos(Math.PI / 4))
      return <path d={`M${x0 - y0 - 400} -400L${x0} ${y0}A${r} ${r} 0 0 0 250 ${y}H540`} key={i} stroke="currentColor" strokeWidth="3" />
    })}
  </svg>
)
