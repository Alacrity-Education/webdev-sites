import React from 'react'

import * as b from './blocuri'

/** blockType in content/pages/*.json -> component in ./blocuri.tsx */
const blocuri: Record<string, React.ComponentType<any>> = {
  erou: b.Erou,
  antet: b.Antet,
  casa: b.Casa,
  pasi: b.Pasi,
  galerie: b.Galerie,
  locuri: b.Locuri,
  sectiuni: b.Sectiuni,
  cercuri: b.Cercuri,
  orar: b.OrarBloc,
  contact: b.Contact,
}

export const RenderBlocks: React.FC<{ blocks: { blockType: string }[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Bloc = blocuri[blockType]
      if (!Bloc) throw new Error(`RenderBlocks: unknown blockType "${blockType}"`)
      return <Bloc key={i} {...props} />
    })}
  </>
)
