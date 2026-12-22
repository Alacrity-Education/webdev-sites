import React from 'react'

/** The mark from the office's logo, redrawn as vectors. */
export const Mark: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden="true" className={className} viewBox="118 28 734 520">
    <path
      d="M118 530 298 268V530ZM328 226 470 28V530H328ZM648 32V370A33 33 0 1 0 686 338V198C780 206 852 284 852 378 852 472 774 548 678 548 572 548 492 448 492 308 492 190 552 84 648 32Z"
      fill="currentColor"
    />
  </svg>
)
