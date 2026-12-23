import React from 'react'

type Part = { part: string; label: string; href: string }

/** The first screen's drawing: a person dressed for the cleanroom, each piece linked to its section. */
const PARTS: Part[] = [
  { part: 'hood', label: 'Bonete și glugi', href: '/imbracaminte#bonete' },
  { part: 'suit', label: 'Salopete', href: '/imbracaminte#salopete' },
  { part: 'gloves', label: 'Mănuși', href: '/imbracaminte#manusi' },
  { part: 'covers', label: 'Acoperitoare încălțăminte', href: '/imbracaminte#acoperitoare' },
]

export const SuitDrawing: React.FC = () => (
  <svg aria-hidden="true" className="suit-figure" viewBox="0 0 300 760">
    <g className="p-covers">
      <path d="M88 588 L140 588 L141 690 C142 704 146 716 146 730 C146 742 138 748 118 748 L78 748 C62 748 56 738 64 728 C78 714 88 704 90 688 Z" />
      <path d="M212 588 L160 588 L159 690 C158 704 154 716 154 730 C154 742 162 748 182 748 L222 748 C238 748 244 738 236 728 C222 714 212 704 210 688 Z" />
      <path className="ln" d="M89 612 H140 M160 612 H211 M91 690 H141 M159 690 H209 M60 740 H146 M154 740 H240" />
    </g>
    <g className="p-gloves">
      <path d="M36 388 L70 392 L70 414 C76 422 80 434 78 444 C76 450 70 448 68 440 L66 434 C68 452 66 470 58 474 C48 478 36 472 32 456 C28 440 32 420 34 408 Z" />
      <path d="M264 388 L230 392 L230 414 C224 422 220 434 222 444 C224 450 230 448 232 440 L234 434 C232 452 234 470 242 474 C252 478 264 472 268 456 C272 440 268 420 266 408 Z" />
      <path className="ln" d="M48 472 L49 446 M57 473 L58 446 M252 472 L251 446 M243 473 L242 446" />
    </g>
    <g className="p-suit">
      <path d="M116 146 C96 156 70 160 58 176 C44 196 40 250 36 300 C33 338 32 366 32 392 C44 400 60 402 74 398 C78 360 86 316 92 280 C93 310 90 340 88 366 C82 440 84 530 84 600 C102 608 124 608 143 600 C146 540 148 490 150 440 C152 490 154 540 157 600 C176 608 198 608 216 600 C216 530 218 440 212 366 C210 340 207 310 208 280 C214 316 222 360 226 398 C240 402 256 400 268 392 C268 366 267 338 264 300 C260 250 256 196 242 176 C230 160 204 156 184 146 Z" />
      <path className="ln" d="M150 168 V416 M92 280 C92 256 90 238 86 222 M208 280 C208 256 210 238 214 222 M90 344 H210 M33 378 C46 386 62 388 76 384 M267 378 C254 386 238 388 224 384 M150 416 C140 412 116 398 90 396 M150 416 C160 412 184 398 210 396 M170 222 H204 V256 H170 Z" />
    </g>
    <g className="p-hood">
      <path d="M150 14 C112 14 94 42 94 80 C94 106 100 122 92 146 C84 160 96 172 112 176 C136 184 164 184 188 176 C204 172 216 160 208 146 C200 122 206 106 206 80 C206 42 188 14 150 14 Z" />
      <path className="face" d="M108 74 C108 66 114 63 122 63 H178 C186 63 192 66 192 74 V84 C192 92 187 95 178 95 H122 C113 95 108 92 108 84 Z" />
      <path className="ln" d="M96 52 C126 44 174 44 204 52 M112 104 C124 112 176 112 188 104 M114 118 C128 126 172 126 186 118 M150 134 V180" />
      <path className="brow" d="M121 71 C126 68 133 68 138 71 M162 71 C167 68 174 68 179 71" />
      <circle className="eye" cx="130" cy="80" r="4.5" />
      <circle className="eye" cx="170" cy="80" r="4.5" />
    </g>
  </svg>
)

export const Suit: React.FC = () => (
  <div className="suit">
    <SuitDrawing />
    <ul>
      {PARTS.map((p) => (
        <li className={`at-${p.part}`} key={p.part}>
          <a href={p.href}>{p.label}</a>
        </li>
      ))}
    </ul>
  </div>
)
