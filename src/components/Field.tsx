import React from 'react'

const TOPS = [62, 74, 89, 107, 129, 156, 189, 229, 277]
const row = (y: number) => `M0 ${y + 8}C420 ${y - 26} 980 ${y + 30} 1600 ${y - 14}V340H0z`

/** The striped banner of the company's site, drawn as a field: rows of crop, a strip of rapeseed,
 *  two trees and a tractor. The trees rise above the box, beside the text. */
export const Field: React.FC = () => (
  <svg aria-hidden="true" className="field" preserveAspectRatio="xMaxYMax slice" viewBox="0 0 1600 320">
    <g fill="#4d6c1e">
      <path d="M1404 60l5-120h10l7 120zM1512 60l4-96h9l6 96z" />
      <circle cx="1414" cy="-92" r="56" />
      <circle cx="1378" cy="-58" r="36" />
      <circle cx="1452" cy="-56" r="38" />
      <circle cx="1520" cy="-56" r="42" />
      <circle cx="1494" cy="-32" r="27" />
      <circle cx="1548" cy="-30" r="28" />
    </g>
    <path d={row(38)} fill="#f0c419" />
    {TOPS.map((y, i) => (
      <path d={row(y)} fill={i % 2 ? '#aed074' : '#6d8f35'} key={y} />
    ))}
    <g transform="translate(1090 62)">
      <path d="M58 6V-46h62l14 46h66q10 0 10 10v36H48V6z" fill="#26370c" />
      <path d="M70-34h40l10 34H70z" fill="#eef5e0" />
      <path d="M166 0v-34h8V0z" fill="#26370c" />
      <circle cx="74" cy="44" fill="#26370c" r="42" />
      <circle cx="74" cy="44" fill="#f0c419" r="18" />
      <circle cx="188" cy="58" fill="#26370c" r="27" />
      <circle cx="188" cy="58" fill="#f0c419" r="11" />
    </g>
  </svg>
)
