import React from 'react'

const FLAMES =
  'M413 80C438 128 432 150 415 184C406 204 408 232 422 239C474 248 508 276 508 326C508 392 424 434 424 486C424 532 500 528 501 612C504 616 536 586 536 556C536 526 488 516 488 478C488 428 562 424 562 366C562 332 532 306 548 252C552 322 638 332 638 396C638 444 586 436 586 500C586 520 610 532 610 566C610 588 604 604 593 618H258C241 604 232 584 232 562C232 532 258 520 258 488C258 450 228 436 228 392C228 330 300 330 297 252C322 300 292 330 292 362C292 414 356 418 356 474C356 512 308 516 308 554C308 576 322 594 333 602C338 502 428 480 428 398C428 334 331 366 331 274C331 204 412 160 413 80Z'

/** The flames of the company's mark, redrawn from its banner. */
export const Flames: React.FC<React.SVGProps<SVGPathElement>> = (props) => <path d={FLAMES} {...props} />

/** The mark: flames in a bowl on a yellow square with an orange corner, in a black frame. */
export const Mark: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden="true" className={className} viewBox="24 24 808 808">
    <path d="M24 24H832V832H24Z" fill="#14120f" />
    <path d="M66 66H790V790H66Z" fill="#f6b803" />
    <path d="M790 360V790H362Z" fill="#f38f03" />
    <Flames fill="#14120f" />
    <path d="M270 636H580C540 690 310 690 270 636Z" fill="#14120f" />
  </svg>
)

export const Logo: React.FC = () => (
  <span className="logo">
    <Mark />
    <span>
      <b>Hestia</b> protection
    </span>
  </span>
)
