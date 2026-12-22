import type { Metadata } from 'next'
import React from 'react'

import { Antet } from '@/site/blocuri'
import { CardCerc } from '@/site/CardCerc'
import { cercuri, formulareOnlineDeschise, harta, locuri, numara } from '@/site/date'
import { A, Lipsa, tipo } from '@/site/Text'
import { generateMeta } from '@/utilities/generateMeta'

type Args = { params: Promise<{ loc: string }> }

export const dynamicParams = false
export const generateStaticParams = () => locuri.map(({ id }) => ({ loc: id }))

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { loc: id } = await params
  const l = locuri.find((x) => x.id === id)!
  return generateMeta({
    doc: {
      meta: {
        title: `Cercuri ${l.la}`,
        description: `Cercurile Palatului Copiilor Deva ${l.la}, ${l.adresa}: activități, profesori și formulare de înscriere pentru 2026–2027.`,
      },
    },
    path: `/cercuri/${id}`,
  })
}

export default async function PaginaLoc({ params }: Args) {
  const { loc: id } = await params
  const l = locuri.find((x) => x.id === id)!
  const aici = cercuri.filter((c) => c.loc === id)
  return (
    <>
      <Antet
        titlu={`Cercuri ${l.la}`}
        text={`Oferta pentru anul școlar 2026–2027: ${numara(aici.length)}.`}
        sus={[{ label: 'Cercuri', url: '/cercuri' }]}
      />
      <div className="container sectiune doua">
        <ul className="carduri">
          {aici.map((c) => <CardCerc key={c.slug} cerc={c} nivel="h2" />)}
        </ul>
        <aside className="lateral">
          <h2>Unde</h2>
          <p>{tipo(l.adresa)}{l.lipsa && <> <Lipsa>{l.lipsa}</Lipsa></>}</p>
          <p>{tipo(l.cladire)}</p>
          <p><A href={harta(l)}>Vezi pe hartă</A></p>
          <h2>Înscriere</h2>
          <p className="actiuni">
            {formulareOnlineDeschise && <A href={l.formular} className="buton">Formular online</A>}
            <A href={l.fisa} className={formulareOnlineDeschise ? 'buton buton-simplu' : 'buton'}>Fișa de înscriere</A>
          </p>
          {!formulareOnlineDeschise && <p>Formularul online nu mai primea răspunsuri la 22 decembrie 2026.</p>}
          <p><A href="/inscrieri">Cum te înscrii</A></p>
        </aside>
      </div>
    </>
  )
}
