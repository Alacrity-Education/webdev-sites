import React from 'react'

/** Our own drawing, from the firm's logo: the three bars become checked papers standing in the disc. */
export const Papers: React.FC = () => (
  <svg aria-hidden="true" className="papers" viewBox="0 0 720 640">
    <circle className="disc" cx="345" cy="560" r="335" />
    <g transform="translate(136 452) rotate(18.5)">
      <rect className="sheet" x="0" y="-330" width="124" height="330"/>
      <path className="row" d="M16 -292h44"/>
      <path className="sum" d="M86 -292h22"/>
      <path className="row" d="M16 -262h34"/>
      <path className="sum" d="M80 -262h28"/>
      <path className="row" d="M16 -232h48"/>
      <path className="sum" d="M90 -232h18"/>
      <path className="row" d="M16 -202h40"/>
      <path className="sum" d="M84 -202h24"/>
      <path className="row" d="M16 -172h30"/>
      <path className="sum" d="M80 -172h28"/>
      <path className="row" d="M16 -142h46"/>
      <path className="sum" d="M88 -142h20"/>
      <path className="total" d="M66 -120h42M66 -111h42"/>
      <rect className="sheet" x="150" y="-440" width="124" height="440"/>
      <path className="row" d="M194 -396h62"/>
      <path className="tick" d="M165 -397l6 7l12-15"/>
      <path className="row" d="M194 -354h48"/>
      <path className="tick" d="M165 -355l6 7l12-15"/>
      <path className="row" d="M194 -312h58"/>
      <path className="tick" d="M165 -313l6 7l12-15"/>
      <path className="row" d="M194 -270h40"/>
      <path className="tick" d="M165 -271l6 7l12-15"/>
      <path className="row" d="M194 -228h62"/>
      <path className="tick" d="M165 -229l6 7l12-15"/>
      <path className="row" d="M194 -186h52"/>
      <path className="tick" d="M165 -187l6 7l12-15"/>
      <path className="row" d="M194 -144h44"/>
      <rect className="box" x="166" y="-151" width="14" height="14"/>
      <path className="row" d="M194 -102h60"/>
      <rect className="box" x="166" y="-109" width="14" height="14"/>
      <rect className="sheet" x="300" y="-400" width="124" height="400"/>
      <path className="row" d="M316 -362h48"/>
      <path className="sum" d="M388 -362h20"/>
      <path className="row" d="M316 -332h38"/>
      <path className="sum" d="M382 -332h26"/>
      <path className="row" d="M316 -302h44"/>
      <path className="sum" d="M386 -302h22"/>
      <rect className="bar" x="316" y="-206" width="14" height="34"/>
      <rect className="bar" x="335" y="-224" width="14" height="52"/>
      <rect className="bar" x="354" y="-216" width="14" height="44"/>
      <rect className="bar" x="373" y="-242" width="14" height="70"/>
      <rect className="bar-red" x="392" y="-264" width="14" height="92"/>
      <path className="row" d="M314 -166h96"/>
      <path className="row" d="M316 -132h60M316 -102h78M316 -72h46"/>
    </g>
  </svg>
)
