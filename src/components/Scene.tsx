import React from 'react'

/** The beat of the line in the company's logo. The straight parts beside it stretch (.wire). */
const Beat: React.FC<{ small?: boolean }> = ({ small }) => (
  <svg aria-hidden="true" className={small ? 'beat beat-small' : 'beat'} viewBox="0 0 48 200">
    <path d={small ? 'M0 100H12L20 60L30 134L36 100H48' : 'M0 100H6L18 6L34 194L42 100H48'} />
  </svg>
)

/** Under the title of an inner page. */
export const Pulse: React.FC = () => (
  <div aria-hidden="true" className="pulse">
    <span className="wire" />
    <Beat />
    <span className="wire wire-end" />
  </div>
)

/** Home page: a base station sends its signal, the line of the logo, to a vehicle with a light bar. */
export const Scene: React.FC = () => (
  <div aria-hidden="true" className="scene">
    <div className="wrap scene-row">
      <svg className="mast" viewBox="0 0 150 320">
        <path className="s-line" d="M20 320L68 62M130 320L82 62M68 62H82M75 62V0M63 88H87M58 116H92M52 148H98M45 186H105M37 230H113M28 278H122M63 88L92 116M87 88L58 116M58 116L98 148M92 116L52 148M52 148L105 186M98 148L45 186M45 186L113 230M105 186L37 230M37 230L122 278M113 230L28 278M28 278L130 320M122 278L20 320" />
        <path className="s-line" d="M92 116H112V70M58 116H38V70" />
        <circle className="s-fill" cx="36" cy="168" r="21" />
        <path className="s-fill" d="M96 134h18q12 21 0 42H96z" />
      </svg>
      <div className="signal">
        <span className="wire" />
        <Beat small />
        <span className="wire wire-mid" />
        <Beat />
        <span className="wire" />
        <svg className="tip" viewBox="0 0 24 200">
          <path d="M0 100H21M8 86L22 100L8 114" />
        </svg>
      </div>
      <svg className="vehicle" viewBox="0 0 300 190">
        <path className="s-line" d="M22 62V0" />
        <path className="s-red" d="M112 34H146V50H104Q104 34 112 34Z" />
        <path className="s-lamp" d="M146 34H180Q188 34 188 50H146Z" />
        <path className="s-fill" d="M98 50H194V56H98Z" />
        <path className="s-fill" d="M8 168V72Q8 56 24 56H196Q208 56 215 66L243 106L280 115Q294 119 294 134V168Z" />
        <path className="s-glass" d="M168 70H193Q200 70 204 76L223 104H168ZM28 70H88V104H28ZM98 70H158V104H98Z" />
        <path className="s-stripe" d="M8 122H294V132H8Z" />
        <circle className="s-tyre" cx="68" cy="166" r="24" />
        <circle className="s-tyre" cx="238" cy="166" r="24" />
        <circle className="s-hub" cx="68" cy="166" r="10" />
        <circle className="s-hub" cx="238" cy="166" r="10" />
      </svg>
    </div>
  </div>
)
