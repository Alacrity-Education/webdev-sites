import React from 'react'

export type SignName = 'proiectare' | 'electrice' | 'retele' | 'antiefractie' | 'incendiu' | 'sonorizare' | 'interfoane' | 'ventilare'

/** One drawn sign for each field of work, centred on 0,0 in a 48 unit square. The plan on the front page and the lists use the same ones. */
const SIGNS: Record<SignName, React.ReactNode> = {
  proiectare: (
    <>
      <path d="M-2-11-12 19M2-11 12 19M-8 6Q0 10 8 6" fill="none" />
      <circle className="b" cy="-14" r="5" />
      <path d="M0-19V-23" />
    </>
  ),
  electrice: (
    <>
      <circle r="17" />
      <path d="M-12-12 12 12M12-12-12 12" />
      <circle className="b" r="5" />
    </>
  ),
  retele: (
    <>
      <path d="M-19-15H19V15H-19z" />
      <path className="b" d="M-13-9h6v7h-6zM-3-9h6v7h-6zM7-9h6v7H7z" />
      <path d="M-13 7H13" />
    </>
  ),
  antiefractie: (
    <>
      <path d="M-4 5V17M-14 17H6" fill="none" />
      <path d="M-19-15 13-11V3L-19 5z" />
      <path className="b" d="M13-9 21-13V5L13 1z" />
    </>
  ),
  incendiu: (
    <>
      <path d="M-17-17H17V17H-17z" />
      <path className="b" d="M1-12Q2-6 7-2 11 2 9 7 6 13 0 13-7 13-9 7-10 1-5-3-4 0-2 0 1-5 1-12z" />
    </>
  ),
  sonorizare: (
    <>
      <path className="b" d="M-18-7H-8V7H-18z" />
      <path d="M-8-7 5-17V17L-8 7z" />
      <path d="M11-7Q15 0 11 7M16-12Q23 0 16 12" fill="none" />
    </>
  ),
  interfoane: (
    <>
      <path d="M-12-20H12V20H-12z" />
      <path d="M-6-13H6M-6-8H6M-6-3H6" />
      <circle className="b" cy="9" r="5" />
    </>
  ),
  ventilare: (
    <>
      <circle r="19" />
      <path className="b" d="M0 0Q-9-7-3-15 5-14 0 0zM0 0Q11-4 15 5 9 11 0 0zM0 0Q-2 11-12 10-13 2 0 0z" />
    </>
  ),
}

export const Sign: React.FC<{ name: SignName; x?: number; y?: number }> = ({ name, x = 0, y = 0 }) => {
  if (!SIGNS[name]) throw new Error(`content: unknown sign "${name}"`)
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="sign">{SIGNS[name]}</g>
    </g>
  )
}

export const SignIcon: React.FC<{ name: SignName }> = ({ name }) => (
  <svg aria-hidden="true" className="sign-icon" viewBox="-25 -25 50 50">
    <Sign name={name} />
  </svg>
)
