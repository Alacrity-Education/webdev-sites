import React from 'react'

/** Top of a copier: document feeder, scanner and control panel, with the four colours of the logo as buttons.
 *  The body below it is CSS (.copier-body), so that the page's text can come out of its slot as a printed sheet. */
export const CopierTop: React.FC = () => (
  <svg aria-hidden="true" className="copier-top" focusable="false" viewBox="0 0 1120 190">
    {/* sheets waiting in the feeder */}
    <path d="M250 62 330 6h330l-28 56z" fill="#cfd8dd" />
    <path d="M238 62 318 0h330l-28 62z" fill="#fff" />
    <path d="M338 20h236M322 33h238M306 46h200" fill="none" stroke="#aebbc2" strokeWidth="5" />
    {/* feeder */}
    <path d="M150 112V78a22 22 0 0 1 22-22h508a22 22 0 0 1 21 15l13 41z" fill="#191919" />
    <path d="M190 84h330" stroke="#4a4f52" strokeLinecap="round" strokeWidth="6" />
    {/* scanner */}
    <path d="M44 126a14 14 0 0 1 14-14h1004a14 14 0 0 1 14 14v64H44z" fill="#f3f6f7" />
    <path d="M44 146h1032" stroke="#c3ced4" strokeWidth="4" />
    {/* control panel */}
    <path d="m770 146 22-94a14 14 0 0 1 14-11h250a14 14 0 0 1 14 17l-20 88z" fill="#191919" />
    <path d="m806 124 13-56a6 6 0 0 1 6-5h88a6 6 0 0 1 6 7l-12 54z" fill="#fff" />
    <path d="M836 82h56M831 98h36" stroke="#0094de" strokeLinecap="round" strokeWidth="6" />
    <circle cx="952" cy="80" fill="#f3f6f7" r="11" />
    <circle cx="984" cy="80" fill="#de2121" r="11" />
    <circle cx="1016" cy="80" fill="#fff700" r="11" />
    <path d="M940 110h72" stroke="#0094de" strokeLinecap="round" strokeWidth="14" />
  </svg>
)
