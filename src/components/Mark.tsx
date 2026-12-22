import React from 'react'

/** A small window with one lit pane, beside the name. Provisional: same drawing as public/favicon.svg. */
export const Mark: React.FC = () => (
  <svg aria-hidden="true" className="mark" viewBox="0 0 32 32">
    <path d="M0 0H32V32H0Z" fill="#1b3a61" />
    <path d="M17.5 4H28V14.5H17.5Z" fill="#f3b62f" />
    <path d="M4 4H14.5V14.5H4ZM4 17.5H14.5V28H4ZM17.5 17.5H28V28H17.5Z" fill="#fff" />
  </svg>
)
