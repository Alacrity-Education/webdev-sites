import React from 'react'

/** The parts of the drawing that lead to a page. The names are also the CSS classes p-<name>. */
export type PartId = 'schimb' | 'echip' | 'uzura' | 'rulare' | 'filtre' | 'motor'

const Part: React.FC<{ id: PartId; links?: Record<string, string>; children: React.ReactNode }> = ({ id, links, children }) =>
  links ? (
    // The same link stands beside the drawing as text, so keyboards and screen readers skip this one.
    <a className={`part p-${id}`} data-part={id} href={links[id]} tabIndex={-1}>
      {children}
    </a>
  ) : (
    <g className={`part p-${id}`}>{children}</g>
  )

/** Excavator seen from the side. Black is the machine, white is what the company supplies.
 *  With `links` (the start page) each white part leads to its page; with `only` just that part is white. */
export const Machine: React.FC<{ links?: Record<string, string>; only?: PartId }> = ({ links, only }) => (
  <svg aria-hidden="true" className={only ? `machine only only-${only}` : 'machine'} preserveAspectRatio="xMaxYMax meet" strokeLinecap="round" strokeLinejoin="round" viewBox={links ? '0 0 1100 500' : '90 70 900 430'}>
    <g className="body">
    <rect x="700" y="396" width="110" height="30" />
    <path d="M684 392 652 398Q642 388 636 376L528 214Q512 192 486 190L336 178Q314 172 314 152 316 132 338 130L500 120Q548 120 570 154L700 356Z" />
    <path d="M400 98Q402 82 386 80L364 80 296 138 196 364Q196 384 214 388 228 388 234 376L354 192Q366 176 370 158Z" />
    <path d="M612 400V374Q612 360 626 360H734V312Q734 298 748 298H936Q974 298 980 338L974 386Q972 400 956 400Z" />
    <path d="M904 300V246L920 238V300Z" />
    <path d="M626 366 640 222Q642 204 660 204H728Q740 204 740 216V366Z" />
    </g>
    <path className="glass" d="M644 348 656 232Q657 222 667 222H694V348ZM706 222H724V348H706Z" />
    <path className="line" d="M948 312Q958 316 960 338L956 388" />
    <Part id="schimb" links={links}><path className="rod" d="M392 92 470 106" /><path className="case" d="M446 101 530 114" /><path className="barrel" d="M446 101 530 114" /><path className="rod" d="M548 208 600 300" /><path className="case" d="M588 279 646 384" /><path className="barrel" d="M588 279 646 384" /><path className="rod" d="M208 318 254 238" /><path className="case" d="M246 252 306 142" /><path className="barrel" d="M246 252 306 142" /></Part>
    <path className="link" d="M208 318 238 340M208 318 168 372" />
    <Part id="echip" links={links}><path className="shape" d="M154 364Q190 348 236 374L244 390 288 470 276 492H176Q104 482 104 424 106 384 154 364Z" /><path className="thin" d="M136 408Q130 450 182 462L250 466" /></Part>
    <Part id="uzura" links={links}><path className="shape" d="M284 462 304 456 354 484 340 494 276 494Z" /><path className="thin" d="M306 462 300 490" /></Part>
    <Part id="rulare" links={links}><rect className="shape" x="556" y="418" width="396" height="76" rx="38" /><rect className="shoes" x="556" y="418" width="396" height="76" rx="38" /><g className="solid"><circle cx="596" cy="456" r="22" /><circle cx="912" cy="456" r="22" /><circle cx="662" cy="470" r="12" /><circle cx="708" cy="470" r="12" /><circle cx="754" cy="470" r="12" /><circle cx="800" cy="470" r="12" /><circle cx="846" cy="470" r="12" /><path d="M640 438H868V452H640Z" /></g><circle className="hole" cx="596" cy="456" r="7" /><circle className="hole" cx="912" cy="456" r="7" /></Part>
    <Part id="filtre" links={links}><path className="shape" d="M786 298V276H814V298Z" /><path className="shape" d="M770 246Q770 236 780 236H820Q830 236 830 246V276H770Z" /><path className="thin" d="M784 248V264M800 248V264M816 248V264" /></Part>
    <Part id="motor" links={links}><rect className="shape" x="758" y="314" width="172" height="72" rx="6" /><g className="solid"><path d="M790 344H890V376H790Z" /><path d="M792 324H812V340H792ZM818 324H838V340H818ZM844 324H864V340H844ZM870 324H888V340H870Z" /><circle cx="776" cy="354" r="11" /><path d="M894 350H916V372H894Z" /></g></Part>
    {links && (
      <>
        <path className="leaders" d="M70 306 124 392M470 64V96M800 152V228M872 234V300" />
        <path className="leaders on-black" d="M872 300V312M322 494V526M754 497V526" />
      </>
    )}
  </svg>
)
