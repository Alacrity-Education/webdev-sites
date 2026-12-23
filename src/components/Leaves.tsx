import React from 'react'

/** The four leaves of the logo, redrawn. One leaf stands for each field of certification. */
export const LEAF = {
  plante: 'M205 140C420 140 585 270 574 605 470 580 390 545 345 490 280 400 280 250 205 140Z',
  uleiuri: 'M592 612C590 500 595 420 640 385 680 355 750 362 803 382 800 460 800 530 765 575 720 625 650 630 592 612Z',
  animale: 'M570 632C480 595 350 580 290 605 190 650 150 800 152 955 260 930 400 945 480 895 560 850 570 740 570 632Z',
  procesate: 'M588 632C690 660 770 710 805 765 850 850 850 940 845 1040 760 1015 680 960 645 880 600 790 588 740 588 632Z',
}
export type LeafName = keyof typeof LEAF

/** What stands on each leaf, drawn around 0,0 in a box of about 100. */
const SIGN: Record<LeafName, React.ReactNode> = {
  plante: (
    <>
      <path d="M0 58V-22" fill="none" stroke="currentColor" strokeWidth="6" />
      {[-14, 8, 30].map((y) => (
        <React.Fragment key={y}>
          <path d={`M-4 ${y + 14}C-26 ${y + 10}-30 ${y - 6}-26 ${y - 18}-10 ${y - 14}-3 ${y - 2}-4 ${y + 14}Z`} />
          <path d={`M4 ${y + 14}C26 ${y + 10} 30 ${y - 6} 26 ${y - 18} 10 ${y - 14} 3 ${y - 2} 4 ${y + 14}Z`} />
        </React.Fragment>
      ))}
      <path d="M0-60C13-46 13-34 0-22-13-34-13-46 0-60Z" />
    </>
  ),
  animale: (
    <path d="M-30-34C-44-36-50-46-48-60-38-48-28-46-18-46H18C28-46 38-48 48-60 50-46 44-36 30-34L32-27C42-32 54-31 62-23 56-10 42-6 31-10L25 20C32 28 30 46 18 52 8 57-8 57-18 52-30 46-32 28-25 20L-31-10C-42-6-56-10-62-23-54-31-42-32-32-27ZM-16-14a5 5 0 1 0 .1 0ZM16-14a5 5 0 1 0 .1 0ZM-9 33a4 4 0 1 0 .1 0ZM9 33a4 4 0 1 0 .1 0Z" fillRule="evenodd" />
  ),
  procesate: <path d="M-28-56H28V-40H-28ZM-24-34H24C35-28 38-20 38-10V44C38 52 33 56 26 56H-26C-33 56-38 52-38 44V-10C-38-20-35-28-24-34ZM-24-2V32H24V-2Z" fillRule="evenodd" />,
  uleiuri: <path d="M0-58C22-26 36-6 36 16A36 36 0 0 1-36 16C-36-6-22-26 0-58ZM-22 16A22 22 0 0 0 0 38V29A13 13 0 0 1-13 16Z" fillRule="evenodd" />,
}

/** Leaves for the first screen: the logo's shape, large, with the four signs. */
export const Leaves: React.FC = () => (
  <svg aria-hidden="true" className="leaves" viewBox="145 135 705 910">
    {(
      [
        ['plante', 'translate(452 376) scale(1.45)'],
        ['uleiuri', 'translate(697 492) scale(1.05)'],
        ['animale', 'translate(368 766) scale(1.5)'],
        ['procesate', 'translate(728 836) scale(1.12)'],
      ] as [LeafName, string][]
    ).map(([name, place]) => (
      <g className={`leaf-${name}`} key={name}>
        <path className="leaf" d={LEAF[name]} />
        <g className="sign" transform={place}>
          {SIGN[name]}
        </g>
      </g>
    ))}
  </svg>
)

const BOX: Record<LeafName, string> = {
  plante: '200 135 380 475',
  uleiuri: '587 355 221 275',
  animale: '147 585 428 375',
  procesate: '583 627 270 418',
}

/** One leaf alone, as the marker of its field. */
export const Leaf: React.FC<{ name: LeafName }> = ({ name }) => (
  <svg aria-hidden="true" className={`leaf-one leaf-${name}`} viewBox={BOX[name]}>
    <path className="leaf" d={LEAF[name]} />
  </svg>
)

export const Sign: React.FC<{ name: LeafName }> = ({ name }) => (
  <svg aria-hidden="true" className="sign-one" viewBox="-66 -66 132 132">
    <g className="sign">{SIGN[name]}</g>
  </svg>
)
