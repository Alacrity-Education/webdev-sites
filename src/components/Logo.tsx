import React from 'react'

/** The company's round badge, redrawn (public/stg.svg), with its name and slogan. */
export const Logo: React.FC = () => (
  <span className="logo">
    <svg aria-hidden="true" viewBox="0 0 200 200">
      <use href="/stg.svg#s" />
    </svg>
    <span>
      <strong>STG 2000</strong>
      <span>Securitatea e cu noi!</span>
    </span>
  </span>
)
