import React from 'react'
import { A, Md, Paragraphs } from '@/components/Md'
import { Models } from '@/components/Models'
import { getCompany } from '@/data/site'
import type { Catalog as CatalogData } from '@/types'
import { Section } from './Section'

/** All models of one kind, then the company's drawing that explains the measures. */
export async function Catalog({ catalog }: { catalog: CatalogData }) {
  const { email, checked } = await getCompany()
  const { legend } = catalog
  return (
    <>
      <Section>
        <p className="models-hint">
          Dimensiunile sunt în milimetri. Literele sunt explicate în <a href="#legenda">legendă</a>. Apăsați pe un model ca să vedeți fișa lui.
        </p>
        <Models catalog={{ one: catalog.one, filter: catalog.filter, models: catalog.models }} email={email} />
        <p className="source">
          Fișele sunt cele de pe <A href={catalog.source}>misorf.ro</A>, pagină actualizată în {catalog.updated} și citită la {checked}. Întrebați la
          telefon sau pe e-mail dacă modelul se mai produce.
        </p>
      </Section>
      <Section id="legenda" pale title="Legendă">
        <div className="legend">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={legend.image.alt} decoding="async" height={legend.image.height} loading="lazy" src={legend.image.url} width={legend.image.width} />
          <div className="stack">
            <Paragraphs text={legend.note} />
            {legend.measures.length > 0 && (
              <dl className="measures">
                {legend.measures.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>
                      <Md>{v}</Md>
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </Section>
    </>
  )
}
