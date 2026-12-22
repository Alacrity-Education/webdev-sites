import React from 'react'

import * as b from '@/site/blocuri'

/** blockType in content/pages/*.json -> component in src/site/blocuri.tsx */
const blocuri: Record<string, React.ComponentType<any>> = {
  erou: b.Erou,
  antet: b.Antet,
  text: b.Text,
  domenii: b.Domenii,
  acum: b.Acum,
  lucrari: b.Lucrari,
  cluburi: b.Cluburi,
  cauta: b.Cauta,
  orar: b.Orar,
  pasi: b.Pasi,
  formulare: b.Formulare,
  documente: b.Documente,
  anunturi: b.Anunturi,
  cadre: b.Cadre,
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
