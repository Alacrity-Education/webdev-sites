import React from 'react'

/** The inside of the flask, between the two walls and the liquid. */
const INSIDE = 'M330 60H476V318C552 344 604 404 612 500L398 640L182 500C192 404 254 340 330 312z'

/** The flask of the laboratory's own logo, with mountains behind the glass and a ridge along the whole first screen. */
const Flask: React.FC = () => (
  <>
    <path d="M-2400 580V470l210-70 160 60 240-90 190 80 230-70 210 76 260-96 180 84 220-74 190 66 150-40 130-150 74 66 92-128 104 120 66-56 150 172 190-90 180 90 240-84 210 74 230-70 200 80 240-90 160 70V580z" fill="var(--glass)" />
    <path d="M-2400 580v-60l260-40 220 36 260-50 240 46 250-40 230 34 260-44 200 40 230-24 170-54 140 40 110-66 130 78 150-34 190 60 240-40 230 36 250-44 230 40 260-36 250 38v80z" fill="var(--surface)" fillOpacity=".55" />
    <g transform="translate(51.400 -2.700) scale(.7)">
      <clipPath id="flask-inside">
        <path d={INSIDE} />
      </clipPath>
      <path d={INSIDE} fill="#fff" />
      <g clipPath="url(#flask-inside)">
        <path d="M120 640l170-240 52 60 92-130 84 116 40-44 160 238z" fill="var(--glass)" />
        <path d="M120 640l116-156 58 52 88-110 76 84 48-46 180 176z" fill="var(--surface)" />
      </g>
      <g fill="var(--brand)">
        <path d="M338 53H228a34 34 0 0 0 0 68h41v146C190 312 136 385 120 470l64 24c14-88 74-160 154-184z" />
        <path d="M468 53h110a34 34 0 0 1 0 68h-39v154c74 40 118 106 133 191l-64 28c-12-86-66-154-140-178z" />
      </g>
      <path d="M58 455c100 76 214 110 340 110s240-36 342-110c-14 18-42 38-62 57C677 680 556 797 398 797S117 680 117 512c-20-18-40-36-59-57z" fill="var(--liquid)" />
      <g fill="#fff">
        <circle cx="412" cy="622" r="17" />
        <circle cx="356" cy="657" r="16" />
        <circle cx="412" cy="714" r="25" />
      </g>
    </g>
    <path d="M-2400 580v-32h5460v32z" fill="var(--deep)" />
  </>
)

const DRAWINGS = { flask: Flask }

/** The drawing named in home.json, in the colours from lab.json: --brand, --deep, --liquid, --surface, --glass, --accent. */
export const Drawing: React.FC<{ name: keyof typeof DRAWINGS }> = ({ name }) => {
  const Picture = DRAWINGS[name]
  if (!Picture) throw new Error(`content/pages: unknown drawing "${name}"; there are ${Object.keys(DRAWINGS).join(', ')}`)
  return (
    <svg aria-hidden="true" className="drawing" viewBox="0 0 660 580">
      <Picture />
    </svg>
  )
}
