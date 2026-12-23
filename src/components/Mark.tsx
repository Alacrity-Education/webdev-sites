import React from 'react'

/** The office's mark: a black corner over a red square. */
export const Mark: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 60 60">
    <path className="mark-corner" d="M0 0h60v60H35V25H0z" />
    <path className="mark-square" d="M0 30h30v30H0z" />
  </svg>
)
