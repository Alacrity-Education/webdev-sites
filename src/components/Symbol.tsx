import React from 'react'

export type SymbolName = 'retea' | 'post' | 'bransament' | 'bloc' | 'interior'

/** Symbols of a single-line diagram, 72 x 72, with the conductor in orange at mid height.
 *  `.wire-end` parts reach the edges and are hidden where the line runs downwards. */
const SHAPES: Record<SymbolName, React.ReactNode> = {
  retea: (
    <>
      <path className="ink" d="M36 5 22 69M36 5l14 64M18 20h36M26.500 48.500h19M22 69l23.500-20.500M50 69 26.500 48.500" />
      <path className="wire" d="M8 34h56" />
      <path className="wire wire-end" d="M0 34h8M64 34h8" />
      <path className="ink" d="M20 20v9M52 20v9" />
    </>
  ),
  post: (
    <>
      <path className="wire wire-end" d="M0 34h9M63 34h9" />
      <circle className="ink" cx="27" cy="34" r="18" />
      <circle className="ink" cx="45" cy="34" r="18" />
    </>
  ),
  bransament: (
    <>
      <path className="wire" d="M8 34h56" />
      <path className="wire wire-end" d="M0 34h8M64 34h8" />
      <path className="ink" d="M36 34v30M27 55l9 10 9-10" />
      <circle className="solid" cx="36" cy="34" r="7" />
    </>
  ),
  bloc: (
    <>
      <path className="wire wire-end" d="M0 34h12M60 34h12" />
      <path className="ink" d="M12 8h48v54H12zM12 26h48" />
      <path className="ink" d="M23 17h26M36 34v6M30 42l12 8M36 52v4" />
    </>
  ),
  interior: (
    <>
      <path className="wire wire-end" d="M0 34h14" />
      <circle className="ink" cx="36" cy="34" r="22" />
      <path className="ink" d="m20.500 18.500 31 31M51.500 18.500l-31 31" />
    </>
  ),
}

export const Symbol: React.FC<{ name: SymbolName }> = ({ name }) => (
  <svg aria-hidden="true" className={`symbol symbol-${name}`} height="72" viewBox="0 0 72 72" width="72">
    {SHAPES[name]}
  </svg>
)
