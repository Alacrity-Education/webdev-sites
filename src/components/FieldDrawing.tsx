import React from 'react'
import type { Field } from '@/types'

/**
 * One of the three squares of the firm's logo, with a section through the ground instead of a
 * letter. The ground line runs at the same height in all three, so that squares placed side by
 * side are joined by it, as in the logo. The part in the accent colour is the engineer's work:
 * seismic isolators, the pipe, the deck of the bridge.
 */
const PARTS: Record<Field, React.ReactNode> = {
  cladiri: (
    <>
      <path className="d-line" d="M0 110H34V146H166V110H200" />
      <path
        className="d-solid"
        d="M44 118V46H38V38H72L100 20L128 38H162V46H156V118Z
           M58 56V72H70V56Z M82 56V72H94V56Z M106 56V72H118V56Z M130 56V72H142V56Z
           M58 84V104H70V84Z M82 84V104H94V84Z M106 84V104H118V84Z M130 84V104H142V84Z"
      />
      <path className="d-solid" d="M44 143H156V158H44Z" />
      <path
        className="d-accent"
        d="M52 122H72V127H52Z M55 129H69V132H55Z M52 134H72V139H52Z
           M90 122H110V127H90Z M93 129H107V132H93Z M90 134H110V139H90Z
           M128 122H148V127H128Z M131 129H145V132H131Z M128 134H148V139H128Z"
      />
    </>
  ),
  apa: (
    <>
      <path className="d-line" d="M0 110H138M162 110H200" />
      <path className="d-solid" d="M34 30H94V34L86 62H42L34 34Z M60 18H68V30H60Z M52 62H76L80 118H48Z" />
      <path className="d-line" d="M138 107V166H162V107" />
      <path className="d-accent-line" d="M64 118V150H200" />
    </>
  ),
  drumuri: (
    <>
      <path className="d-line" d="M0 110H12L28 166H172L188 110H200" />
      <path className="d-line d-arch" d="M44 166C50 14 150 14 156 166" />
      <path className="d-line d-thin" d="M68 72V110M84 56V110M100 52V110M116 56V110M132 72V110" />
      <path className="d-accent" d="M6 104H194V115H6Z" />
    </>
  ),
}

export const FieldDrawing: React.FC<{ field: Field }> = ({ field }) => (
  <svg aria-hidden="true" className="field-drawing" viewBox="0 0 200 200">
    {PARTS[field]}
  </svg>
)
