import React from 'react'
import { PLUG } from '@/components/Logo'
import { A, Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

type Props = { title: string; phone: Action; text: string[]; actions?: Action[] }

/** How to ask for an offer: the phone number, large. The logo's cable comes in from the right edge and ends in its plug. */
export const Call: React.FC<Props> = ({ title, phone, text, actions }) => (
  <section className="band call-band">
    <svg aria-hidden="true" className="cable" preserveAspectRatio="xMinYMid slice" viewBox="0 0 2400 900">
      <g transform="translate(0 154)">
        <path d={PLUG} fill="currentColor" />
        <path d="M24 248H108M24 338H108" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="30" />
        <path
          d="M310 296H820C1180 296 1330 160 1240 10C1160 -110 960 -50 990 130C1030 370 1330 500 1700 420C1980 360 2140 296 2420 296H9000"
          fill="none"
          stroke="currentColor"
          strokeWidth="38"
        />
      </g>
    </svg>
    <div className="wrap">
      <div className="call-text">
        <h2>{joined(title)}</h2>
        <p className="big-phone">
          <A href={phone.href}>{phone.label}</A>
        </p>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
