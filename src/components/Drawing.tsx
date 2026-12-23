import React from 'react'

/** Rows of the two columns: how long each amount is. Both columns add up to the same total. */
const ROWS = [
  [64, 0],
  [0, 88],
  [46, 0],
  [72, 0],
  [0, 58],
  [38, 74],
] as const

/** A stethoscope listening to a trial balance: the firm's trade and its clients' in one picture. */
export const Drawing: React.FC = () => (
  <svg aria-hidden="true" className="drawing" viewBox="0 0 620 520">
    <path className="d-sheet" d="M40 44h372v476H40z" />
    <path className="d-rule" d="M72 116h308" />
    <path className="d-ink" d="M72 84h118M262 84h36M344 84h36" />
    {ROWS.map(([left, right], i) => {
      const y = 152 + i * 38
      return (
        <React.Fragment key={y}>
          <path className="d-soft" d={`M72 ${y}h${[96, 74, 112, 84, 104, 66][i]}`} />
          {left > 0 && <path className="d-ink" d={`M${298 - left} ${y}h${left}`} />}
          {right > 0 && (
            <path
              className="d-ink"
              d={`M${380 - Math.min(right, 66)} ${y}h${Math.min(right, 66)}`}
            />
          )}
        </React.Fragment>
      )
    })}
    <path className="d-rule" d="M72 378h308" />
    <path className="d-ink" d="M72 418h64M242 418h56M324 418h56" />
    <path className="d-double" d="M242 440h56M324 440h56M242 448h56M324 448h56" />
    <path
      className="d-tube"
      d="M508 219C508 330 604 330 604 420 604 490 540 506 480 500 380 490 330 468 304 440"
    />
    <path className="d-metal" d="M440 40C424 120 448 214 508 214S592 120 576 40" />
    <path className="d-tips" d="M440 40l10-14M576 40l-10-14" />
    <circle className="d-bell" cx="270" cy="418" r="50" />
    <circle className="d-lens" cx="270" cy="418" r="34" />
  </svg>
)
