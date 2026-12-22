import React from 'react'
import { getPhoto } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { EMAIL, OFFICIAL, PHONES } from '@/site/nav'
import { Ext, Fact, PageHead, Section, Todo } from '@/site/parts'
import { Pic } from '@/site/Pic'

export const metadata = pageMeta('/ateliere', 'Ateliere de teatru', 'Micul actor: atelierele de teatru pentru copii ale Teatrului de Păpuși „Prichindel” Alba Iulia.')

export default async function Workshops() {
  const photo = await getPhoto(5)
  return (
    <>
      <PageHead title="Ateliere de teatru">
        <p>
          La „Micul actor”, copiii încearcă actoria, animația păpușilor și improvizația și află cum se face un spectacol.
        </p>
      </PageHead>
      <Section>
        <div className="split">
          <Pic photo={photo} sizes="(min-width: 768px) 50vw, 90vw" />
          <div>
            <h2>Ediția următoare</h2>
            <Todo>datele, vârstele și costul atelierelor din 2027. Nu erau publicate la 22 decembrie 2026.</Todo>
            <p>
              Întrebări: <a href={PHONES[0]!.href}>{PHONES[0]!.label}</a> sau <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>
          </div>
        </div>
      </Section>
      <Section title="Cum a fost în 2026" tint>
        <p>Atelierele au fost anunțate pentru ianuarie–aprilie 2026, după-amiaza, la sediul teatrului.</p>
        <dl className="facts">
          <Fact title="Arta actorului">
            Marți, de la 27 ianuarie, pentru 8–12 ani. Coordonatori: Irina Melnic și Iulian Costea.
          </Fact>
          <Fact title="Arta animației">
            Joi, de la 29 ianuarie, pentru 7–13 ani. Coordonatori: Laura Boboc și Adam Boboc.
          </Fact>
          <Fact title="Cost și locuri">
            200 de lei de copil, cel mult 15 cursanți la fiecare atelier. Al doilea copil din familie și următorii
            aveau reducere de 50%.
          </Fact>
        </dl>
        <p>Înscrierile s-au făcut prin e-mail, în ordinea sosirii, și s-au încheiat la 23 ianuarie 2026.</p>
        <p className="note">
          Sursa: <Ext href={`${OFFICIAL}wp-content/uploads/2026/01/Afis_Workshop-2026.jpg`}>afișul atelierelor din 2026</Ext>.
        </p>
      </Section>
    </>
  )
}
