import React from 'react'

/** Our own flat drawing of a CT scanner, in the colours of the site. */
export const Scanner: React.FC = () => (
  <svg aria-hidden="true" className="scanner" viewBox="0 0 560 400">
    <path d="M0 356h560" stroke="#fff" strokeWidth="4" />
    <rect fill="#fff" height="306" rx="44" width="292" x="236" y="48" />
    <path d="M484 48a44 44 0 0 1 44 44v262h-44z" fill="#ecd3d2" />
    <circle cx="368" cy="184" fill="#ecd3d2" r="112" />
    <circle cx="368" cy="184" fill="#960d18" r="84" />
    <path d="M320 184a48 48 0 0 1 48-48M335 217a48 48 0 0 1-9-11" fill="none" stroke="#fff" strokeLinecap="round" strokeOpacity=".55" strokeWidth="5" />
    <rect fill="#fff" height="92" width="132" x="52" y="262" />
    <path d="M150 262h34v92h-34z" fill="#ecd3d2" />
    <path d="M22 224h330a14 14 0 0 1 14 14v10a14 14 0 0 1-14 14H36a14 14 0 0 1-14-14z" fill="#2b2627" />
    <path d="M22 206a10 10 0 0 1 10-10h42q16 0 26 10l6 6h238a12 12 0 0 1 12 12H22z" fill="#fff" />
    <rect fill="#c1121f" height="10" rx="5" width="64" x="336" y="318" />
    <circle cx="418" cy="323" fill="#c1121f" r="5" />
  </svg>
)
