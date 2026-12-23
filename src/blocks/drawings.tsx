import React from 'react'

const bars = [6, 3, 9, 4, 3, 7, 3, 5, 10, 3, 6, 4, 8, 3, 5]
/** Bars of a bar code without numbers: a drawing, not a real code. */
const Bars: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => {
  let at = x
  return (
    <path
      d={bars
        .map((w) => {
          const d = `M${at} ${y}h${w}v${h}h-${w}z`
          at += w + 5
          return d
        })
        .join('')}
      fill="var(--ink)"
    />
  )
}
const Ribbon: React.FC<{ transform: string; mono?: string }> = ({ transform, mono }) => (
  <g transform={transform}>
    <path
      d="M1051 8C1012 96 945 134 885 166C815 203 760 232 745 278C775 292 805 300 832 302C900 262 960 248 1005 220C1035 201 1051 182 1051 155ZM962 470C995 473 1030 484 1051 497C1040 550 1005 582 960 609C890 650 795 690 742 772V605C752 578 800 555 850 531C890 512 930 495 962 470Z"
      fill={mono ?? 'var(--lime)'}
    />
    <path d="M740 285C800 312 860 316 920 322C970 328 1015 338 1051 352V487C1000 467 950 462 890 457C830 452 780 445 740 420Z" fill={mono ?? '#fff'} />
  </g>
)

/** A torn, faded sample and the label made again from it. */
export const SampleDrawing: React.FC = () => (
  <svg aria-label="Desen: o mostră de etichetă ruptă, iar lângă ea eticheta refăcută" className="drawing" role="img" viewBox="0 0 560 300">
    <g transform="rotate(-5 130 160)">
      <path d="M32 60h150l22 22-16 24 20 26-18 30 14 24-20 30 8 28H32a14 14 0 0 1-14-14V74a14 14 0 0 1 14-14z" fill="#dfe9e2" />
      <Ribbon mono="#a9c0b6" transform="translate(-62 82) scale(.19)" />
      <path d="M50 226h96" stroke="#a9c0b6" strokeWidth="7" />
    </g>
    <path d="M238 150h44m-15-15 15 15-15 15" fill="none" stroke="var(--teal)" strokeWidth="5" />
    <rect fill="var(--teal)" height="236" rx="16" width="226" x="314" y="32" />
    <Ribbon transform="translate(251 52) scale(.19)" />
    <path d="M352 224h150M382 242h90" stroke="#fff" strokeWidth="7" />
  </svg>
)

/** How a preprinted label works: as delivered, then with the buyer's own data. */
export const PreprintedDrawing: React.FC = () => (
  <div className="steps">
    {['Cum o primiți: culorile și logo-ul sunt tipărite, zona de date e goală.', 'Ce adăugați: data, ora, lotul sau alte date care se schimbă.'].map((text, i) => (
      <figure key={text}>
        <svg aria-hidden="true" viewBox="0 0 300 200">
          <rect fill="#fff" height="196" rx="14" stroke="var(--line)" strokeWidth="2" width="296" x="2" y="2" />
          <path d="M2 74V16A14 14 0 0 1 16 2h268a14 14 0 0 1 14 14v58z" fill="var(--teal)" />
          <Ribbon transform="translate(-48 8) scale(.077)" />
          <path d="M60 30h110M60 48h70" stroke="#fff" strokeWidth="7" />
          {i === 0 ? (
            <rect fill="none" height="88" stroke="var(--teal)" strokeDasharray="7 6" strokeWidth="2" width="260" x="20" y="92" />
          ) : (
            <>
              <path d="M24 106h84M24 128h64M24 150h84M24 172h50" stroke="var(--ink)" strokeWidth="6" />
              <Bars h={78} x={128} y={98} />
            </>
          )}
        </svg>
        <figcaption>{text}</figcaption>
      </figure>
    ))}
  </div>
)
