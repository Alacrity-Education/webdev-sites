import React from 'react'

/** A laboratory beaker with a young plant, after the leaf and glass of the logo, on a table. */
const Beaker: React.FC = () => (
  <>
    <circle cx="330" cy="290" fill="var(--glass)" r="236" />
    <path d="M196 236h268v274a40 40 0 0 1-40 40H236a40 40 0 0 1-40-40z" fill="#fff" />
    <path d="M196 372h268v138a40 40 0 0 1-40 40H236a40 40 0 0 1-40-40z" fill="var(--surface)" />
    <path d="M330 520C330 420 326 330 330 196" fill="none" stroke="var(--brand)" strokeLinecap="round" strokeWidth="12" />
    <path d="M330 214c-12-74 22-126 88-154 18 72-12 128-88 154z" fill="var(--liquid)" />
    <path d="M330 300c-10-64-58-100-128-100 6 66 54 104 128 100z" fill="var(--brand)" />
    <path d="M330 356c10-52 46-82 104-86-2 56-42 88-104 86z" fill="var(--liquid)" />
    <ellipse cx="330" cy="372" fill="var(--liquid)" fillOpacity=".45" rx="134" ry="13" />
    <path d="M176 236h308" stroke="var(--deep)" strokeLinecap="round" strokeWidth="18" />
    <path d="M196 240v270a40 40 0 0 0 40 40h188a40 40 0 0 0 40-40V240" fill="none" stroke="var(--deep)" strokeWidth="10" />
    <path d="M424 330h36M438 370h22M424 410h36M438 450h22M424 490h36" stroke="var(--deep)" strokeWidth="6" />
    <circle cx="262" cy="448" fill="#fff" r="10" />
    <circle cx="288" cy="490" fill="#fff" r="7" />
    <circle cx="386" cy="462" fill="var(--accent)" r="9" />
    <rect fill="var(--deep)" height="30" width="6660" x="-3000" y="550" />
  </>
)

const DRAWINGS = { beaker: Beaker }

/** The drawing named in home.json, in the colours from lab.json: --brand, --deep, --liquid, --surface, --glass, --accent. */
export const Drawing: React.FC<{ name: keyof typeof DRAWINGS }> = ({ name }) => {
  const Picture = DRAWINGS[name]
  if (!Picture) throw new Error(`content/pages: unknown drawing "${name}"; there are ${Object.keys(DRAWINGS).join(', ')}`)
  return (
    <svg aria-hidden="true" className="drawing" viewBox="0 0 660 580">
      <Picture />
    </svg>
  )
}
