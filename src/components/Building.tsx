import Link from 'next/link'
import React from 'react'

/**
 * First screen: a building cut open, with the equipment the company supplies in its place.
 * Blue is the air brought in, red the air taken out or heated, as in the two discs of the logo.
 * Every piece links to its catalogue page. On wide screens the labels stand on the drawing;
 * on small ones the drawing shows numbers and the labels are the list under it.
 */
const PARTS: { n: number; label: string; href: string; x: number; y: number; dot: [number, number] }[] = [
  { n: 1, label: 'Centrale tratare aer', href: '/produse/centrale-tratare-aer', x: 236, y: 40, dot: [236, 48] },
  { n: 2, label: 'Desfumare', href: '/produse/protectie-incendii', x: 690, y: 58, dot: [690, 58] },
  { n: 3, label: 'Anemostate', href: '/produse/anemostate', x: 236, y: 290, dot: [236, 290] },
  { n: 4, label: 'Grile', href: '/produse/grile', x: 583, y: 314, dot: [583, 318] },
  { n: 5, label: 'Climatizare', href: '/produse/climatizare', x: 684, y: 262, dot: [684, 262] },
  { n: 6, label: 'Convectori', href: '/produse/convectori-de-pardoseala', x: 716, y: 330, dot: [734, 326] },
  { n: 7, label: 'Hote bucătărie', href: '/produse/hote-bucatarie', x: 214, y: 412, dot: [214, 414] },
  { n: 8, label: 'Automatizare', href: '/produse/automatizare', x: 388, y: 424, dot: [388, 424] },
  { n: 9, label: 'Tubulatură textilă', href: '/produse/tubulatura-textila', x: 606, y: 470, dot: [606, 456] },
  { n: 10, label: 'Perdele de aer cald', href: '/produse/perdele-aer-cald', x: 690, y: 528, dot: [742, 520] },
]

const Air: React.FC<{ d: string; hot?: boolean }> = ({ d, hot }) => <path className={hot ? 'b-air b-hot' : 'b-air'} d={d} />

export const Building: React.FC = () => (
  <div className="building">
    <svg aria-hidden="true" viewBox="0 0 900 600">
      {/* rooms */}
      <path className="b-room" d="M60 160H840V560H60z" />
      <path className="b-floor2" d="M70 170H830V350H70z" />
      {/* walls, slab, ground */}
      <path className="b-wall" d="M50 150h800v20h-800z M60 170h10v390h-10z M70 350h770v16h-770z M830 170h10v30h-10z M830 320h10v124h-10z M578 170h10v62h-10z M578 292h10v58h-10z M300 366h10v194h-10z M456 366h10v194h-10z" />
      <path className="b-ground" d="M-900 560H1800V600.8H-900z" />
      {/* window of the upper right room */}
      <path className="b-glass" d="M831 200H839V320H831z" />

      {/* 1. Air handling unit on the roof */}
      <path className="b-unit" d="M150 82H330V142H150z" />
      <path className="b-line" d="M196 82V142M242 82V142M288 82V142M152 146V150M328 146V150M160 142V150M320 142V150" />
      <path className="b-line" d="M158 96L188 128M158 108L180 132M168 90L190 112" />
      <circle className="b-line" cx="265" cy="112" r="17" />
      <path className="b-line" d="M265 112L265 97M265 112L278 120M265 112L252 120" />
      <path className="b-line b-hotline" d="M206 128C214 90 224 134 232 96" />
      <Air d="M116 112H142" />
      <path className="b-tip" d="M140 104L152 112L140 120z" />

      {/* supply duct */}
      <path className="b-duct" d="M296 142H324V186H512V214H120V186H296z" />
      <path className="b-duct" d="M484 214H512V384H484z" />
      <path className="b-line b-thin" d="M170 186V214M340 186V214M440 186V214M484 260H512M484 310H512" />
      {/* 3. diffusers */}
      <path className="b-unit" d="M152 214H200L212 228H140z M352 214H400L412 228H340z" />
      <Air d="M150 236C136 246 116 250 92 252M176 238V276M202 236C216 246 232 250 254 252" />
      <Air d="M350 236C336 246 318 250 296 252M376 238V276M402 236C416 246 434 250 456 252" />
      {/* 4. transfer grille in the partition */}
      <path className="b-unit" d="M575 232H591V292H575z" />
      <path className="b-line" d="M577 242L589 238M577 252L589 248M577 262L589 258M577 272L589 268M577 282L589 278" />
      <Air d="M530 262H568M598 262H634" />

      {/* 2. smoke fan */}
      <path className="b-unit" d="M656 128H724V150H656z M664 106H716L724 128H656z M650 100H730V106H650z" />
      <path className="b-line b-hotline" d="M672 117H708" />
      <Air d="M676 94V74M704 94V74" hot />
      {/* 5. ceiling cassette */}
      <path className="b-unit" d="M644 170H724V194H644z M636 194H732V202H636z" />
      <Air d="M640 210C628 220 616 224 604 226M728 210C740 220 752 224 766 226" />
      {/* 6. floor convector under the window */}
      <path className="b-trench" d="M776 350H822V362H776z" />
      <path className="b-line" d="M782 354V360M790 354V360M798 354V360M806 354V360M814 354V360" />
      <Air d="M788 342C780 322 796 306 788 284M810 342C802 322 818 306 810 284" hot />

      {/* furniture above */}
      <path className="b-soft" d="M150 316H260V322H150z M160 322H166V350H160z M244 322H250V350H244z M186 296H222V316H186z M370 316H470V322H370z M380 322H386V350H380z M454 322H460V350H454z M400 296H436V316H400z" />

      {/* 7. kitchen hood and its duct, up through the roof */}
      <path className="b-duct b-hotduct" d="M78 118H104V440H132V466H78z" />
      <path className="b-unit" d="M70 104H112V112H70z" />
      <path className="b-unit" d="M124 436H250L276 474H98z" />
      <Air d="M91 98V78" hot />
      <path className="b-soft" d="M120 512H254V560H120z M136 500H172V512H136z M196 504H238V512H196z" />
      <Air d="M154 496C148 490 160 486 154 480M216 498C210 492 222 486 216 480" hot />

      {/* 8. control panel */}
      <path className="b-unit" d="M348 446H428V560H348z" />
      <path className="b-screen" d="M364 460H412V486H364z" />
      <path className="b-line" d="M368 500H380M392 500H408M368 514H408" />
      <circle className="b-red" cx="388" cy="534" r="6" />

      {/* fire damper where the duct crosses the slab */}
      <path className="b-damper" d="M476 346H520V370H476z" />
      <path className="b-line b-hotline" d="M484 366L512 350" />
      {/* 9. textile duct */}
      <path className="b-textile" d="M484 384H730A20 20 0 0 1 730 424H504A20 20 0 0 1 484 404z" />
      <path className="b-line b-thin" d="M540 366V384M610 366V384M680 366V384" />
      <Air d="M540 430V446M580 430V446M640 430V446M680 430V446" />
      {/* 10. air curtain over the entrance */}
      <path className="b-unit" d="M764 424H830V444H764z" />
      <path className="b-door" d="M831 448H839V560H831z" />
      <Air d="M780 452V548M796 452V548M812 452V548" hot />

      <g className="b-dots">
        {PARTS.map(({ n, dot: [x, y] }) => (
          <g key={n}>
            <circle cx={x} cy={y} r="21" />
            <text textAnchor="middle" x={x} y={y + 9}>
              {n}
            </text>
          </g>
        ))}
      </g>
    </svg>
    <ol className="b-labels">
      {PARTS.map((p) => (
        <li key={p.n} style={{ '--x': `${(p.x / 9).toFixed(2)}%`, '--y': `${(p.y / 6).toFixed(2)}%` } as React.CSSProperties}>
          <Link href={p.href}>{p.label}</Link>
        </li>
      ))}
    </ol>
  </div>
)
