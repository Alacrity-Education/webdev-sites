import React from 'react'

import * as b from '@/site/blocuri'

/** blockType in content/pages/*.json -> component in src/site/blocuri.tsx */
const blocuri: Record<string, React.ComponentType<any>> = {
  erou: b.Erou,
  antet: b.Antet,
  usi: b.Usile,
  localitati: b.Localitati,
  galerie: b.Galerie,
  stiri: b.Stiri,
  arhiva: b.Arhiva,
  text: b.TextSimplu,
  fapte: b.Fapte,
  documente: b.Documente,
  pasi: b.Pasi,
  formulare: b.Formulare,
  adrese: b.Adrese,
  distante: b.Distante,
  cercuri: b.Cercurile,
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
