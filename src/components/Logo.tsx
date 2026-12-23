import React from 'react'

/** The company's mark, redrawn as two flat bands. `dark` is the colour of the upper one. */
export const Logo: React.FC<{ dark?: string }> = ({ dark = 'var(--ink)' }) => (
  <svg aria-hidden="true" className="logo" viewBox="45 45 800 703">
    <path d="M45 748V125A80 80 0 0 1 125 45H765A80 80 0 0 1 845 125V465A78 78 0 0 1 767 543H520A57 57 0 0 1 520 429H580A134 134 0 0 0 580 161H310A110 110 0 0 0 200 271V748Z" fill={dark} />
    <path d="M845 600V748H325A70 70 0 0 1 255 678V300A70 70 0 0 1 325 230H580A68 68 0 0 1 580 366H508A117 117 0 0 0 508 600Z" fill="var(--orange)" />
  </svg>
)
