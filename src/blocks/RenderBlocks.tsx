import React from 'react'

import * as b from './blocuri'

/** blockType in content/pages/*.json -> component in ./blocuri.tsx */
const blocuri: Record<string, React.ComponentType<any>> = {
  erou: b.Erou,
  antet: b.Antet,
  cercuriGrila: b.CercuriGrila,
  cercuriLista: b.CercuriLista,
  puncte: b.Puncte,
  carduri: b.Carduri,
  cronologie: b.Cronologie,
  panou: b.Panou,
  stiri: b.Stiri,
  text: b.Text,
  sectiuni: b.Sectiuni,
  contact: b.Contact,
  proiect: b.Proiect,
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
