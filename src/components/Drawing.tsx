import React from 'react'

export type DrawingName = 'mast' | 'lights' | 'gps' | 'network'

/** Small drawings of our own for the fields of work, in the style of the first screen. The text beside them says the same. */
const ART: Record<DrawingName, React.ReactNode> = {
  mast: (
    <>
      <path className="s-line" d="M72 138L94 44M128 138L106 44M94 44H106M100 44V22M88 70H112M81 100H119M88 70L119 100M112 70L81 100M81 100L128 138M119 100L72 138" />
      <path className="d-signal" d="M76 48Q64 34 76 20M60 56Q42 34 60 12M124 48Q136 34 124 20M140 56Q158 34 140 12" />
    </>
  ),
  lights: (
    <>
      <path className="s-red" d="M52 62H100V92H40V74Q40 62 52 62Z" />
      <path className="s-fill" d="M100 62H148Q160 62 160 74V92H100Z" />
      <path className="s-fill" d="M32 92H168V102H32Z" />
      <path className="s-line" d="M20 134Q24 114 44 114H156Q176 114 180 134" />
      <path className="d-signal" d="M70 48V26M46 52L34 34M24 72L6 64" />
      <path className="s-line" d="M130 48V26M154 52L166 34M176 72L194 64" />
    </>
  ),
  gps: (
    <>
      <path className="s-line" d="M20 48L72 30L128 48L180 30V120L128 138L72 120L20 138ZM72 30V120M128 48V138" />
      <path className="d-signal" d="M42 112L72 88L100 104L138 70" />
      <path className="s-red" d="M138 72Q114 46 114 32A24 24 0 0 1 162 32Q162 46 138 72Z" />
      <circle className="d-dot" cx="138" cy="32" r="9" />
    </>
  ),
  network: (
    <>
      <path className="s-line" d="M100 46V78M40 104V78H160V104M100 78V104" />
      <path className="s-fill" d="M70 14H130V46H70Z" />
      <path className="d-dot" d="M80 26H104V34H80Z" />
      <path className="s-red" d="M114 25H122V35H114Z" />
      <path className="s-fill" d="M18 104H62V134H18ZM78 104H122V134H78ZM138 104H182V134H138Z" />
      <path className="d-dot" d="M26 111H54V127H26ZM86 111H114V127H86ZM146 111H174V127H146Z" />
    </>
  ),
}

export const Drawing: React.FC<{ name: DrawingName }> = ({ name }) => (
  <svg aria-hidden="true" className="drawing" viewBox="0 0 200 150">
    {ART[name]}
  </svg>
)
