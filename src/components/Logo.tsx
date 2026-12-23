import React from 'react'

/** The firm's mark, redrawn as shapes: the "L" and the yellow corner make a frame, the "G" stands inside it. */
export const Logo: React.FC<{ name: string }> = ({ name }) => (
  <>
    <svg aria-hidden="true" className="logo-mark" viewBox="0 0 79 43">
      <path d="M12 0h67v43H52v-6.500h15v-30H12z" fill="#ffee00" />
      <path d="M0 0h12v36.500h40V43H0z" fill="#e600e5" />
      <path d="M49.500 13.200A16.500 11 0 1 0 49 30.300V22.600H38" fill="none" stroke="#e600e5" strokeWidth="4.600" />
    </svg>
    <b>{name}</b>
  </>
)
