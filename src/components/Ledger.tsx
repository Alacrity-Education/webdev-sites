import React from 'react'

const ROWS = Array.from({ length: 11 }, (_, i) => 92 + i * 34)
/** Lengths of the pen strokes on each page: text on the left of a row, a figure on the right. */
const LEFT = [[118, 44], [92, 36], [140, 52], [76, 30], [128, 44], [104, 38], [84, 52], [134, 30]]
const RIGHT = [[96, 38], [132, 50], [112, 32], [80, 44], [124, 38]]

const Entries: React.FC<{ x: number; end: number; rows: number[][] }> = ({ x, end, rows }) => (
  <g className="ledger-pen">
    {rows.map(([text, sum], i) => (
      <React.Fragment key={i}>
        <path d={`M${x} ${ROWS[i]! - 11}h${text}`} />
        <path d={`M${end - sum!} ${ROWS[i]! - 11}h${sum}`} />
      </React.Fragment>
    ))}
  </g>
)

/** The open account book of the firm's own website, with its five index tabs, drawn flat. No readable figures. */
export const Ledger: React.FC = () => (
  <svg aria-hidden="true" className="ledger" viewBox="0 0 640 500">
    <g transform="rotate(-5 320 300)">
      {[70, 148, 226, 304, 382].map((y) => (
        <rect className="ledger-tab" height="66" key={y} rx="6" width="50" x="6" y={y} />
      ))}
      <rect className="ledger-cover" height="500" rx="12" width="592" x="34" y="36" />
      <path className="ledger-stack" d="M50 56h560v480H50z" />
      <path className="ledger-page" d="M56 48h270v490H56zM334 48h270v490H334z" />
      <path className="ledger-gutter" d="M322 48h16v490h-16z" />
      <path className="ledger-rule" d={ROWS.map((y) => `M56 ${y}h266M338 ${y}h266`).join('')} />
      <path className="ledger-column" d="M84 48v490M89 48v490M246 48v490M366 48v490M371 48v490M526 48v490" />
      <Entries end={310} rows={LEFT} x={100} />
      <Entries end={592} rows={RIGHT} x={382} />
      {/* The double line under a final total: the mark repeated across the site. */}
      <path className="ledger-total" d="M534 262h60M534 270h60" />
      <g transform="translate(404 420) rotate(-32)">
        <path className="ledger-pencil" d="M0 0h196v20H0z" />
        <path className="ledger-pencil-dark" d="M0 13h196v7H0z" />
        <path className="ledger-wood" d="M0 0v20L-30 10z" />
        <path className="ledger-cover" d="M-20 6.700v6.600L-30 10z" />
        <path className="ledger-tab" d="M196 0h14v20h-14z" />
      </g>
      <path className="ledger-clip" d="M126 78V36a13 13 0 0 1 26 0v54a9 9 0 0 1-18 0V44" />
    </g>
  </svg>
)
