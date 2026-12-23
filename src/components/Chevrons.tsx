import React from 'react'

/** The three red arrows that stand before the headings of the company's website.
 *  Here they show the direction of flow in the pipe. */
export const Chevrons: React.FC = () => (
  <svg aria-hidden="true" className="chevrons" height="20" viewBox="0 0 48 20" width="48">
    <path d="M0 0h4l10 10L4 20H0zM15 0h8l10 10-10 10h-8l10-10zM30 0h8l10 10-10 10h-8l10-10z" fill="currentColor" />
  </svg>
)
