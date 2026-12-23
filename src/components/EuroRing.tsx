import React from 'react'

/** Our own drawing: the euro sign of the logo as an open gold ring with a stone, for the two trades of the house. */
export const EuroRing: React.FC = () => (
  <svg aria-hidden="true" className="ring" viewBox="0 0 640 700">
    <g transform="rotate(6 330 400)">
      <g fill="none">
        <path d="M514.900 229.500A240 240 0 1 0 514.900 570.500" stroke="#cd9933" strokeWidth="84" />
        <path d="M530.900 213.900A263 263 0 1 0 530.900 586.100" stroke="#ffcc66" strokeWidth="38" />
      </g>
      <path d="M22 326h414l-14 52H8zM22 422h388l-14 52H8z" fill="#ffcc66" />
      <path d="M22 326h414l-4 14H18zM22 422h388l-4 14H18z" fill="#ffe3a8" />
      {/* The stone and its setting */}
      <path d="M262 100h136l-24 62h-88z" fill="#cd9933" />
      <path d="M270 20h120l46 50-106 86L224 70z" fill="#fff" />
      <path d="M270 20l-46 50h64zM390 20l46 50h-64z" fill="#f6d3cf" />
      <path d="M288 70h84l-42 86z" fill="#f3e6e4" />
      <path d="M224 70h64l42 86zM436 70h-64l-42 86z" fill="#e2aaa5" />
    </g>
  </svg>
)
