import React from 'react'

/** The Quick-Bind as one bent wire, traced from the company's own render of the clamp. */
const WIRE =
  'M301 129 L281 163 C270 181 271 209 288 209 C294 209 297 205 303 201 L381 154 C398 144 444 132 468 154 C486 170 483 192 467 201 L388 247 C372 256 360 232 340 243 L183 332 C174 337 170 339 158 339 L92 339 C71 339 63 346 57 364 L41 412'

export const Clip: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden="true" className={className} viewBox="28 116 462 306">
    <path d={WIRE} fill="none" pathLength={1} stroke="currentColor" strokeLinejoin="round" strokeWidth="17" />
  </svg>
)
