import React from 'react'

import { nb } from '@/components/arte/ui'

/** The shield from the school's crest, redrawn (public/sigla.svg), and the name as text. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/sigla.svg" alt="" width="543" height="570" />
    <span>
      {nb('Liceul de Arte')}
      <b>„Ionel Perlea” Slobozia</b>
    </span>
  </span>
)
