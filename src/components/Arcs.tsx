import React from 'react'

/** The four crescents of the company's logo, redrawn. The gap is where the logo carries the name. */
export const Arcs: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden="true" className={className} fill="currentColor" viewBox="38 1 42 86">
    <path d="M47 14C49.500 6 53 2 58.500 2S67.500 6 70 14C66.500 10 63 8 58.500 8S50.500 10 47 14Z" />
    <path d="M43.500 30.500C46.500 20 51 14 58.700 14S71 20 74 30.500C69.500 25 65 22 58.700 22S48 25 43.500 30.500Z" />
    <path d="M39.500 51C43 37 49 30 59 30S75.500 37 79 51C73 43.500 67 40 59 40S45.500 43.500 39.500 51Z" />
    <path d="M39 64C42.500 79 49 86 59 86S75.500 79 79 64C73 71.500 67 75 59 75S45 71.500 39 64Z" />
  </svg>
)
