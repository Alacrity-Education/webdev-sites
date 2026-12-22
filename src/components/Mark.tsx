import React from 'react'

const LEAVES =
  'M380 285C330 225 240 190 215 100C205 60 195 30 200 10C260 70 320 110 365 165C390 200 385 250 380 285ZM358 347C300 320 170 330 120 310C70 290 30 240 40 170C60 215 110 215 165 225C260 230 310 285 358 347ZM440 418C405 400 395 350 410 325C430 290 440 260 433 230C475 235 495 290 485 320C465 360 445 380 440 418ZM522 512C480 470 460 420 480 385C490 365 505 355 508 345C520 380 550 400 546 430C540 470 525 480 522 512Z'

/** The oval and the leaves of the centre's logo, small enough for the bar. Same drawing as public/favicon.svg. */
export const Mark: React.FC = () => (
  <svg aria-hidden="true" className="mark" viewBox="-74 -200 1300 960">
    <ellipse cx="576" cy="280" fill="#dc9d92" rx="650" ry="480" />
    <g fill="#74202b">
      <path d={LEAVES} />
      <path d={LEAVES} transform="matrix(-1 0 0 1 1152 0)" />
      <path d="M576 440C606 500 612 570 576 660C540 570 546 500 576 440Z" />
    </g>
  </svg>
)
