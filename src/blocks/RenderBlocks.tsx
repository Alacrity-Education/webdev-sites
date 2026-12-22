import React from 'react'

import * as palat from './palat'

/** blockType in content/pages/*.json -> component in ./palat.tsx */
const blocuri: Record<string, React.ComponentType<any>> = {
  erou: palat.Erou,
  antet: palat.Antet,
  pasi: palat.Pasi,
  domenii: palat.Domenii,
  cercuri: palat.Cercurile,
  localitati: palat.Localitati,
  citat: palat.Citat,
  stiri: palat.Stiri,
  text: palat.TextSimplu,
  fapte: palat.Fapte,
  istoric: palat.Istoric,
  case: palat.Case,
  proiecte: palat.Proiecte,
  profesori: palat.Profesori,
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
