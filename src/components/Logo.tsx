import React from 'react'

/** The "G" of the company's logo, redrawn from its published picture, with the name as text beside it.
 *  Takes the colour of the text around it. */
export const Logo: React.FC = () => (
  <span className="logo">
    <svg aria-hidden="true" height="48" viewBox="7 11 172 173" width="48">
      <path d="M145.2 45.5A73.6 73.6 0 1 0 166.8 97.5" fill="none" stroke="currentColor" strokeWidth="24" />
      <circle cx="145.2" cy="45.5" fill="currentColor" r="12" />
      <path d="M77 97.4H178.8L172 120H77Q65 108.7 77 97.4z" fill="currentColor" />
    </svg>
    <span className="logo-text">
      <strong>Arcom Gealan</strong>
      <span>Tâmplărie din profile PVC</span>
    </span>
  </span>
)
