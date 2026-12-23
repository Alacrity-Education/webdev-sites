import React from 'react'

/** The bird of the firm's logo: six folded pieces with thin gaps. */
export const Bird: React.FC = () => (
  <>
    <path d="M50 178 228 131 246 207z" />
    <path d="M141 200 248 215 277 346 102 416z" />
    <path d="M106 420 553 243 1103 448z" />
    <path d="M105 430 676 444 365 718z" />
    <path d="M545 570 540 912 370 726z" />
    <path d="M374 740 540 922 458 1132z" />
  </>
)

/** The firm's logo, redrawn as vectors from the published 152 × 82 px picture. */
export const Logo: React.FC = () => (
  <svg aria-label="Donny Group" className="logo" height="76" role="img" viewBox="50 -12 1328 632" width="160">
    <path className="logo-ground" d="M50-12h1328v632H50z" />
    <g fill="none" stroke="#fff" strokeWidth="19">
      <rect height="96" rx="30" width="121" x="127" y="282" />
      <path d="M248 234v153" />
      <rect height="96" rx="30" width="132" x="290" y="282" />
      <path d="M468 273v114M468 312c0-20 10-30 30-30h48c20 0 30 10 30 30v75" />
      <path d="M630 273v114M630 312c0-20 10-30 30-30h52c20 0 30 10 30 30v75" />
      <path d="M790 273v75c0 20 10 30 30 30h86M906 273v204" />
    </g>
    <g fill="none" stroke="#fff" strokeWidth="9">
      <path d="M290 441h-38c-8 0-12 4-12 12v8c0 8 4 12 12 12h36v-15h-24" />
      <path d="M368 477v-36h36c7 0 10 3 10 8v4c0 5-3 8-10 8h-36M398 461l16 16" />
      <rect height="32" rx="11" width="52" x="494" y="441" />
      <path d="M625 436v25c0 8 4 12 12 12h26c8 0 12-4 12-12v-25" />
      <path d="M754 477v-36h36c7 0 10 3 10 9v5c0 6-3 9-10 9h-36" />
    </g>
    <g fill="#fff" transform="translate(928 85) scale(.343 .345)">
      <Bird />
    </g>
  </svg>
)
