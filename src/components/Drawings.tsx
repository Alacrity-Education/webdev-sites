import React from 'react'

/** The five tests of the accreditation annex, standing on the line y = 200. Decoration only: the label is text. */
const DRAWINGS: Record<string, React.ReactNode> = {
  density: (
    <>
      <path className="d-white" d="M56 197V126c0-20 14-30 28-35V66h32v25c14 5 28 15 28 35v71z" />
      <path className="d-blue" d="M59 136c14-7 26-7 41 0s27 7 41 0v58H59z" />
      <path className="d-line" d="M56 197V126c0-20 14-30 28-35V66h32v25c14 5 28 15 28 35v71z" />
      <path className="d-ink" d="M90 40h20l4 28H86z" />
      <path className="d-line" d="M100 40V24" />
      <path className="d-pale-line" d="M72 150v30" />
    </>
  ),
  thickness: (
    <>
      <path className="d-ink" d="M8 182h184v18H8z" />
      <path className="d-blue" d="M8 170h184v12H8z" />
      <path className="d-line" d="M58 128C58 60 84 30 116 44" />
      <path className="d-deep" d="M46 126h24v30l-5 14H51l-5-14z" />
      <rect className="d-ink" height="122" rx="9" width="70" x="106" y="48" />
      <rect className="d-white" height="42" rx="3" width="50" x="116" y="60" />
      <text className="d-text" textAnchor="middle" x="141" y="89">
        µm
      </text>
      <path className="d-dots" d="M126 122h.1M156 122h.1M126 146h.1M156 146h.1" />
    </>
  ),
  hardness: (
    <>
      <path className="d-ink" d="M28 154h58l14 9 14-9h58v46H28z" />
      <path className="d-deep" d="M72 134h56v20H72z" />
      <path className="d-line" d="M100 150v11" />
      <path className="d-blue" d="M86 112h28v22H86z" />
      <circle className="d-white" cx="100" cy="64" r="50" />
      <circle className="d-line" cx="100" cy="64" r="50" />
      <path className="d-thin" d="M66.100 83.600l8-4.600M61 64h9M72.400 36.400l6.300 6.300M100 25v9M127.600 36.400l-6.300 6.300M139 64h-9M133.900 83.600l-8-4.600" />
      <path className="d-needle" d="M100 64l21-21" />
      <circle className="d-ink" cx="100" cy="64" r="6" />
      <text className="d-text" textAnchor="middle" x="100" y="99">
        A
      </text>
    </>
  ),
  retardant: (
    <>
      <path className="d-wood" d="M104 22h66v168h-66z" />
      <path className="d-grain" d="M121 24v60c0 14 8 18 8 32s-8 18-8 32v40M153 24v36c0 12-9 16-9 30s9 18 9 30v68" />
      <path className="d-blue" d="M92 22h13v168H92z" />
      <path className="d-ink" d="M80 188h102v12H80z" />
      <path className="d-ink" d="M22 188h46v12H22zM37 142h16v48H37z" />
      <path className="d-flame" d="M45 142c-19 0-25-13-21-29 3-13 13-18 14-37 14 8 20 19 21 30 4-3 6-7 6-12 10 14 9 48-20 48z" />
      <path className="d-core" d="M45 142c-9 0-13-7-10-15 2-7 8-10 9-20 9 8 13 16 12 24-1 7-5 11-11 11z" />
    </>
  ),
  textile: (
    <>
      <path className="d-ink" d="M8 188h62v12H8zM34 16h11v174H34zM34 16h146v11H34z" />
      <path className="d-white" d="M72 27h92v104c-10 9-20 9-31 1s-20-8-30 0-21 8-31-1z" />
      <path className="d-blue" d="M85 27h13v109c-5 3-9 4-13 2zM111.500 27h13v101c-5-2-9-2-13-.5zM138 27h13v110c-5 1-9 0-13-2z" />
      <path className="d-ink" d="M96 188h44v12H96zM110 172h16v18h-16z" />
      <path className="d-flame" d="M118 172c-17 0-23-11-20-25 3-11 12-16 13-34 13 7 19 17 20 27 3-2 5-6 5-10 9 13 9 42-18 42z" />
      <path className="d-core" d="M118 172c-8 0-12-6-9-13 2-6 7-9 8-18 8 7 12 14 11 21-1 6-4 10-10 10z" />
    </>
  ),
}

export const Drawing: React.FC<{ name: string }> = ({ name }) => {
  if (!DRAWINGS[name]) throw new Error(`content/pages: unknown drawing "${name}"`)
  return (
    <svg aria-hidden="true" viewBox="0 0 200 200">
      {DRAWINGS[name]}
    </svg>
  )
}
