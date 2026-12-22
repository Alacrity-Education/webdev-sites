import React from 'react'

/**
 * Drawings for the circles, all in a 200x200 field and inside about 58 units of
 * its centre (100,106). Flat shapes only: white, ink and yellow, on blue.
 */
const W = '#fff'
const N = '#14215c'
const Y = '#ffc21a'
const line = (w: number, c = N) => ({
  fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
})

const desene: Record<string, React.ReactNode> = {
  ata: (
    <>
      <rect x="66" y="74" width="50" height="62" fill={Y} />
      <path d="M66 84l50-6M66 97l50-6M66 110l50-6M66 123l50-6M66 134l50-5" {...line(3)} />
      <rect x="57" y="60" width="68" height="15" rx="4" fill={W} />
      <rect x="57" y="135" width="68" height="15" rx="4" fill={W} />
      <path d="M116 118c24 2 8 34 26 28 9-3 9-24 8-58" {...line(3.5, Y)} />
      <path d="M150 62c4 0 5 5 5 10l-4 78h-2l-4-78c0-5 1-10 5-10z" fill={W} />
      <ellipse cx="150" cy="75" rx="1.8" ry="7" fill={N} />
    </>
  ),
  rozeta: (
    <>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <path key={a} d="M100 100c-15-16-14-34 0-52 14 18 15 36 0 52z" fill={a % 90 ? Y : W} transform={`rotate(${a} 100 106) translate(0 4)`} />
      ))}
      {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((a) => (
        <circle key={a} cx="100" cy="58" r="4.5" fill={N} transform={`rotate(${a} 100 106)`} />
      ))}
      <circle cx="100" cy="106" r="13" fill={N} />
      <circle cx="100" cy="106" r="5.5" fill={W} />
    </>
  ),
  dialog: (
    <>
      <path d="M52 62h66a8 8 0 018 8v34a8 8 0 01-8 8H80l-17 16v-16H52a8 8 0 01-8-8V70a8 8 0 018-8z" fill={W} />
      <path d="M58 79h50M58 95h34" {...line(6)} />
      <path d="M98 122h34V90h16a8 8 0 018 8v30a8 8 0 01-8 8h-7v14l-15-14H98a8 8 0 01-8-8z" fill={Y} />
      <path d="M104 126h38" {...line(5)} />
    </>
  ),
  tenisi: (
    <>
      <path d="M50 78c10 8 20 7 29-2l12 3c9 17 20 27 38 31 16 3 25 7 25 22v4H46c0-22 0-40 4-58z" fill={W} />
      <path d="M46 132h110v8a8 8 0 01-8 8H54a8 8 0 01-8-8z" fill={N} />
      <path d="M90 100l13-10M99 110l12-11M110 117l11-11" {...line(5)} />
      <path d="M52 116c18 4 34 0 42-6l8 22H50z" fill={Y} />
      <path d="M118 74l10-14M134 82l15-9M140 96l17-3" {...line(5, Y)} />
    </>
  ),
  bec: (
    <>
      <path d="M100 52c23 0 39 16 39 37 0 14-7 22-13 30-4 5-5 9-5 14H79c0-5-1-9-5-14-6-8-13-16-13-30 0-21 16-37 39-37z" fill={Y} />
      <path d="M92 130l-9-34 10 8 7-10 7 10 10-8-9 34" {...line(4.5)} />
      <rect x="80" y="135" width="40" height="8" rx="3" fill={W} />
      <rect x="82" y="146" width="36" height="8" rx="3" fill={W} />
      <path d="M90 157h20l-5 7H95z" fill={N} />
    </>
  ),
  semafor: (
    <>
      <path d="M50 70h22v15zM50 100h22v15zM50 130h22v15zM150 70h-22v15zM150 100h-22v15zM150 130h-22v15z" fill={W} />
      <rect x="70" y="50" width="60" height="112" rx="13" fill={N} />
      <circle cx="100" cy="71" r="13" fill="#f0424b" />
      <circle cx="100" cy="106" r="13" fill="#ffc21a" />
      <circle cx="100" cy="141" r="13" fill="#3ed07f" />
    </>
  ),
  minge: (
    <>
      <path d="M60 78h80M60 94h80M60 110h80M60 126h80M60 142h80M68 70v84M84 70v84M100 70v84M116 70v84M132 70v84" {...line(1.8)} opacity="0.55" />
      <path d="M52 156V64h96v92" {...line(11, W)} strokeLinecap="butt" strokeLinejoin="miter" />
      <path d="M52 156V64h96v92" {...line(11, '#d3222a')} strokeLinecap="butt" strokeLinejoin="miter" strokeDasharray="14 14" />
      <circle cx="106" cy="128" r="29" fill={W} />
      <circle cx="106" cy="128" r="29" {...line(4)} />
      <path d="M81 114c14 10 36 10 50 0M81 142c14-10 36-10 50 0M106 99v58" {...line(4)} />
    </>
  ),
  centura: (
    <>
      <path d="M62 58l24-6 14 14 14-14 24 6 12 40-14 4v58H64v-58l-14-4z" fill={W} />
      <path d="M86 52l34 54M114 52l-18 28" {...line(5)} />
      <path d="M64 114h72v15H64z" fill={N} />
      <path d="M94 126l-18 36 13 5 18-38zM106 126l12 38 13-4-14-36z" fill={N} />
      <rect x="88" y="109" width="25" height="25" rx="6" fill="#d3222a" />
    </>
  ),
  microfon: (
    <g transform="rotate(32 100 106)">
      <path d="M84 92h32l-7 68a9 9 0 01-18 0z" fill={W} />
      <rect x="79" y="84" width="42" height="12" rx="4" fill={N} />
      <path d="M74 80a26 28 0 0152 0v4H74z" fill={Y} transform="translate(0 -1)" />
      <path d="M76 70h48M75 80h50M88 54v29M100 51v32M112 54v29" {...line(2.5)} />
      <rect x="95" y="106" width="10" height="16" rx="5" fill={N} />
    </g>
  ),
  nai: (
    <>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={48 + i * 15} y={60 + i * 1.5} width="13" height={96 - i * 10} rx="6.5" fill={i % 2 ? Y : W} />
      ))}
      <path d="M46 84l108 3v14L46 100z" fill={N} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <ellipse key={i} cx={54.5 + i * 15} cy={66 + i * 1.5} rx="4" ry="3" fill={N} />
      ))}
    </>
  ),
  chitara: (
    <g transform="rotate(38 100 106)">
      <path d="M100 82c12 0 20 6 20 16 0 8-3 9-1 15 3 7 10 11 10 23 0 15-13 24-29 24s-29-9-29-24c0-12 7-16 10-23 2-6-1-7-1-15 0-10 8-16 20-16z" fill={Y} />
      <circle cx="100" cy="116" r="10" fill={N} />
      <rect x="94" y="38" width="12" height="74" fill={W} />
      <path d="M91 24h18l2 20H89z" fill={N} />
      <path d="M94 56h12M94 68h12M94 80h12M94 92h12" {...line(2.2)} />
      <rect x="86" y="138" width="28" height="6" rx="2" fill={N} />
    </g>
  ),
  sevalet: (
    <>
      <path d="M100 48v14M74 134l-14 28M126 134l14 28M100 134v26" {...line(7)} />
      <rect x="56" y="60" width="88" height="68" fill={W} />
      <circle cx="122" cy="80" r="10" fill={Y} />
      <path d="M56 116c16-22 30-22 44-6 14-14 30-12 44 2v16H56z" fill="#0b7d3e" />
      <path d="M56 122c20-10 36-6 50 6H56z" fill={N} />
      <rect x="50" y="127" width="100" height="9" rx="3" fill={N} />
    </>
  ),
  frunza: (
    <>
      <path d="M100 160c0-30 0-44 0-62" {...line(7, W)} />
      <path d="M100 118C62 120 46 98 48 66c34 0 54 18 52 52z" fill={W} />
      <path d="M100 106c-2-32 16-50 52-52 2 34-16 54-52 52z" fill={Y} />
      <path d="M62 80l36 36M138 68l-36 36" {...line(3.5)} />
      <path d="M62 160h76" {...line(8)} />
    </>
  ),
  trusa: (
    <>
      <path d="M82 72v-9a8 8 0 018-8h20a8 8 0 018 8v9" {...line(7)} />
      <rect x="46" y="70" width="108" height="80" rx="9" fill={W} />
      <path d="M46 96h108" {...line(4)} />
      <path d="M100 138c-22-14-26-24-24-32 3-11 18-12 24-1 6-11 21-10 24 1 2 8-2 18-24 32z" fill={Y} />
      <path d="M72 118h16l6-10 9 20 6-10h19" {...line(4)} />
    </>
  ),
  masti: (
    <>
      <path d="M44 62c18 6 34 6 52 0 4 38-2 66-26 74-24-8-30-36-26-74z" fill={W} transform="rotate(-8 70 98)" />
      <path d="M55 88c4-5 10-5 14 0M78 85c4-5 10-5 14 0" {...line(4.5)} />
      <path d="M59 106c10 8 22 6 30-3-1 14-7 21-15 21-7 0-13-6-15-18z" fill={N} />
      <path d="M104 82c18 6 34 6 52 0 4 38-2 66-26 74-24-8-30-36-26-74z" fill={Y} transform="rotate(8 130 118)" />
      <path d="M110 110l14 2M136 115l14 5" {...line(4.5)} />
      <path d="M112 142c6-11 20-10 24 3" {...line(5)} />
    </>
  ),
  creion: (
    <>
      <path d="M48 148c10-16 20 12 32 0s14-6 22-2 20 6 44-4" {...line(6, W)} />
      <g transform="rotate(42 104 92)">
        <rect x="92" y="54" width="25" height="62" fill={Y} />
        <rect x="100" y="54" width="9" height="62" fill={W} />
        <path d="M92 116h25l-12.500 28z" fill={W} />
        <path d="M100.500 134h8l-4 10z" fill={N} />
        <rect x="92" y="44" width="25" height="11" fill={N} />
        <path d="M92 44v-5a7 7 0 017-7h11a7 7 0 017 7v5z" fill="#f59ac9" />
      </g>
    </>
  ),
  foarfeca: (
    <>
      <path d="M44 84h112" {...line(4, W)} strokeDasharray="3 10" />
      <g transform="rotate(20 100 106)">
        <path d="M96 118l12-68c10 10 10 22 6 34l-10 36z" fill={W} />
      </g>
      <g transform="rotate(-20 100 106)">
        <path d="M104 118L92 50c-10 10-10 22-6 34l10 36z" fill={W} />
      </g>
      <circle cx="78" cy="144" r="14" {...line(9, Y)} />
      <circle cx="122" cy="144" r="14" {...line(9, Y)} />
      <path d="M88 133l12-22 12 22" {...line(9, Y)} />
      <circle cx="100" cy="111" r="4.500" fill={N} />
    </>
  ),
  dalta: (
    <>
      <g transform="rotate(45 100 106)">
        <rect x="93" y="84" width="14" height="74" rx="6" fill={W} />
        <rect x="70" y="54" width="60" height="34" rx="5" fill={N} />
        <rect x="70" y="54" width="10" height="34" rx="4" fill={Y} />
      </g>
      <g transform="rotate(-45 100 106)">
        <rect x="92" y="52" width="16" height="42" rx="7" fill={Y} />
        <rect x="96" y="92" width="8" height="38" fill={W} />
        <path d="M90 130h20l-3 24H93z" fill={W} />
      </g>
    </>
  ),
  busola: (
    <>
      <circle cx="100" cy="106" r="54" fill={N} />
      <circle cx="100" cy="106" r="43" fill={W} />
      <path d="M100 68v9M100 135v9M62 106h9M129 106h9" {...line(5)} />
      <path d="M124 80l-14 36-20-20z" fill="#d3222a" />
      <path d="M76 132l14-36 20 20z" fill={N} />
      <circle cx="100" cy="106" r="5" fill={W} />
    </>
  ),
  carte: (
    <>
      <path d="M42 72c20-10 42-8 58 4 16-12 38-14 58-4v70c-20-8-42-6-58 6-16-12-38-14-58-6z" fill={W} />
      <path d="M100 76v72" {...line(4)} />
      <path d="M54 88c12-3 24-2 34 3M54 103c12-3 24-2 34 3M54 118c12-3 24-2 34 3" {...line(4)} />
      <path d="M116 58h26v56l-13-11-13 11z" fill={Y} />
    </>
  ),
  manechin: (
    <>
      <path d="M100 128v26M78 160c6-9 38-9 44 0z" {...line(6)} />
      <path d="M92 48h16v10c10 2 20 5 24 11-2 16-8 22-10 32 0 12 8 20 10 34H68c2-14 10-22 10-34-2-10-8-16-10-32 4-6 14-9 24-11z" fill={W} />
      <path d="M78 101c14 6 30 6 44 0" {...line(6, Y)} />
      <path d="M100 60v74" {...line(3)} strokeDasharray="4 6" />
      <rect x="90" y="43" width="20" height="8" rx="3" fill={N} />
    </>
  ),
  clape: (
    <>
      <rect x="44" y="66" width="112" height="78" rx="6" fill={W} />
      <path d="M66.400 66v78M88.800 66v78M111.200 66v78M133.600 66v78" {...line(3)} />
      <path d="M58 66h16v46H58zM81 66h16v46H81zM126 66h16v46h-16z" fill={N} />
      <rect x="44" y="56" width="112" height="13" rx="5" fill={Y} />
    </>
  ),
  volan: (
    <>
      <circle cx="100" cy="106" r="47" {...line(14, N)} />
      <path d="M58 98h84l-22 24-8 32H88l-8-32z" fill={W} />
      <circle cx="100" cy="112" r="13" fill={Y} />
      <path d="M78 64a47 47 0 0144 0" {...line(14, Y)} strokeLinecap="butt" />
    </>
  ),
}

/** The picture of a card: one drawing on flat blue. The text beside it carries the name. */
export const Desen: React.FC<{ nume: string }> = ({ nume }) => (
  <svg viewBox="30 36 140 140" className="desen" aria-hidden="true" focusable="false">
    {desene[nume] ?? desene.creion}
  </svg>
)
