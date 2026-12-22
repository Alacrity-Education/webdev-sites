import React from 'react'

import * as b from '@/site/blocuri'

/** blockType in content/pages/*.json -> component in src/site/blocuri.tsx */
const blocuri: Record<string, React.ComponentType<any>> = {
  erou: b.Erou,
  antet: b.Antet,
  cautare: b.Cautare,
  servicii: b.Servicii,
  text: b.TextSimplu,
  fapte: b.Fapte,
  randuri: b.Randuri,
  pasi: b.Pasi,
  tabel: b.Tabel,
  tarife: b.Tarife,
  tarife2027: b.Tarife2027,
  loturi: b.Loturi,
  pubele: b.Pubele,
  hotarari: b.Hotarari,
  program: b.ProgramBirou,
  audiente: b.ProgramAudiente,
  galerie: b.Galerie,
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
