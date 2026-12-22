import React from 'react'

import * as b from './blocuri'

/** blockType in content/pages/*.json -> component in ./blocuri.tsx */
const blocuri: Record<string, React.ComponentType<any>> = {
  erou: b.Erou,
  antet: b.Antet,
  domenii: b.Domenii,
  pasi: b.Pasi,
  galerie: b.Galerie,
  cluburi: b.Cluburi,
  noutati: b.Noutati,
  cercuri: b.Cercuri,
  structuri: b.Structuri,
  orar: b.OrarBloc,
  text: b.Text,
  istoric: b.Istoric,
  documente: b.Documente,
  concursuri: b.Concursuri,
  fapte: b.Fapte,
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
