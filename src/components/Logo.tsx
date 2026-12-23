import React from 'react'

/** The office's logo, redrawn as vectors in public/logo.svg: mark and lettering side by side. */
export const Logo: React.FC = () => (
  <span aria-hidden="true" className="logo">
    <svg className="logo-mark" viewBox="0 0 352 364">
      <use href="/logo.svg#mark" />
    </svg>
    <svg className="logo-word" viewBox="0 0 3900 1104">
      <use href="/logo.svg#wordmark" />
    </svg>
  </span>
)
