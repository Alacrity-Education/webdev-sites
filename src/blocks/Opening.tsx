import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'

/** Each leg hangs from the hinge: 418 units long, the points 300 units apart. */
const LEG = 'M-19 0H19L10 318H-10Z'

/** The compass of the firm's sign, drawing a circle. The needle stands in the centre of the circle. */
const Compass: React.FC = () => (
  <svg aria-hidden="true" className="opening-drawing" viewBox="0 0 760 640">
    <g fill="none" stroke="#6b4517">
      <circle cx="470" cy="500" r="300" strokeWidth="3" />
      <path d="M130 500H760M470 160V640" strokeDasharray="26 7 5 7" strokeWidth="1.5" />
    </g>
    <g transform="rotate(-9 470 500)">
      <path d="M226 268A190 190 0 0 0 420 276" fill="none" stroke="#231c0c" strokeWidth="24" />
      <path d="M236 274A190 190 0 0 0 412 280" fill="none" stroke="#f8ce8d" strokeWidth="8" />
      <path d="M320 34V88" stroke="#231c0c" strokeLinecap="round" strokeWidth="30" />
      <path d="M320 34V80" stroke="#b5341f" strokeLinecap="round" strokeWidth="20" />
      <g stroke="#231c0c" strokeLinejoin="round" strokeWidth="5">
        <g transform="translate(320 110) rotate(-21.04)">
          <path d="M-3 318H3L0 418Z" fill="#231c0c" strokeWidth="2" />
          <path d={LEG} fill="#fff" />
          <circle cy="190" fill="#b5341f" r="13" />
        </g>
        <g transform="translate(320 110) rotate(21.04)">
          <path d="M-10 318H10L0 418Z" fill="#231c0c" strokeWidth="2" />
          <path d={LEG} fill="#fff" />
        </g>
        <circle cx="320" cy="110" fill="#fff" r="29" />
      </g>
      <circle cx="320" cy="110" fill="#231c0c" r="8" />
    </g>
  </svg>
)

/** First screen of the home page. */
export const Opening: React.FC<{ title: string; lead: string; actions: Action[] }> = ({
  title,
  lead,
  actions,
}) => (
  <section className="opening">
    <div className="wrap">
      <div className="opening-text">
        <h1>{title}</h1>
        <p className="lead">
          <Md>{lead}</Md>
        </p>
        <Buttons actions={actions} />
      </div>
      <Compass />
    </div>
  </section>
)
