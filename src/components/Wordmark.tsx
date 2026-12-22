import React from 'react'

/** The gallery's handwritten name, traced from the header picture of its own site. Takes the text colour. */
export const Wordmark: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-label="Galeria Basil" className={className} role="img" viewBox="0 0 310.7 57.6">
    <use href="/wordmark.svg#w" />
  </svg>
)
