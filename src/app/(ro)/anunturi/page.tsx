import React from 'react'
import { formatDate } from '@/site/dates'
import { pageMeta } from '@/site/meta'
import { OFFICIAL } from '@/site/nav'
import { Ext, PageHead, Section } from '@/site/parts'

export const metadata = pageMeta('/anunturi', 'Anunțuri', 'Anunțuri ale Teatrului de Păpuși „Prichindel” Alba Iulia: concursuri, examene și achiziții.')

/** [date, title, address on the official website] */
const NEWS: [string, string, [string, string, string][]][] = [
  ['pr', 'Concurs: secretar PR, gradul IA', [
    ['2026-12-18', 'Rezultate finale', 'anunt-rezultatele-finale-obtinute-de-candidati-la-concursul-organizat-in-data-de-14-12-2026-pentru-postul-contractual-vacant-de-secretar-pr-gradul-ia-la-compartimentul-marketing-cultural/'],
    ['2026-12-17', 'Punctajul la interviu', 'anunt-situatia-punctajului-obtinut-de-candidati-in-urma-sustinerii-probei-de-interviu-din-data-de-17-12-2026-pentru-ocuparea-postului-contractual-vacant-de-secretar-pr-gradul-ia-la-compartimentul/'],
    ['2026-12-14', 'Punctajul la proba scrisă', 'anunt-situatia-punctajelor-obtinute-de-candidati-la-proba-scrisa-a-concursului-organizat-in-data-de-14-12-2026-pentru-ocuparea-postului-contractual-de-secretar-pr-gradul-ia-la-compartimenul-market/'],
    ['2026-12-07', 'Selecția dosarelor', 'anunt-selectie-dosare-pentru-participarea-la-concursul-pentru-ocuparea-postului-vacant-de-secretar-pr-gradul-ia-la-compartimentul-marketing-cultural/'],
    ['2026-11-18', 'Anunțul concursului', 'anunt-organizare-concurs-pentru-ocuparea-unui-post-contractual-vacant-de-executie-pe-perioada-nedeterminata-de-secretar-pr/'],
  ]],
  ['actor', 'Examen de promovare: actor, mânuitor păpuși și marionete, gradul I (S)', [
    ['2026-12-10', 'Rezultate finale', 'anunt-rezultate-finale-obtinute-de-candidat-la-examenul-organizat-in-data-de-08-12-2026-pentru-promovarea-in-grade-trepte-profesionale-imediat-superioare-celei-detinute/'],
    ['2026-12-08', 'Punctajul obținut', 'anunt-situatia-punctajului-obtinut-de-candidat-la-examenul-de-promovare-pentru-functia-de-actor-manuitor-papusi-marionete-gradul-i-s/'],
    ['2026-11-23', 'Verificarea dosarelor', 'anunt-verificare-dosare-depuse-pentru-inscrierea-la-examenul-de-promovare-pentru-postul-de-actor-teatru-manuitor-papusi-marionete-gradul-i-s/'],
    ['2026-11-13', 'Anunțul examenului', 'anunt-examen-de-promovare-in-grad-profesional-imediat-superior-functiei-detinute-pentru-functia-contractuala-de-actor-teatru-manuitor-papusi-marionete-gradul-i-s/'],
  ]],
  ['achizitii', 'Invitații de ofertare', [
    ['2026-10-01', 'Reparații curente în curtea interioară a sediului', 'invitatie-depunere-de-oferta-pentru-achizitia-directa-de-lucrari-avand-ca-obiect-lucrari-de-reparatii-curente-in-curtea-interioara-a-sediului-teatrului-de-papusi-prichindel/'],
    ['2026-08-19', 'Reparații interioare și zugrăveli la sediu', 'invitatie-depunere-de-oferta-pentru-achizitia-directa-de-lucrari-avand-ca-obiect-lucrari-de-reparatii-interioare-si-zugraveli-in-locatia-sediului-din-cladirea-teatrului-de-papusi/'],
  ]],
]

export default function News() {
  return (
    <>
      <PageHead title="Anunțuri">
        <p>Cele mai recente anunțuri de angajare, promovare și achiziții, citite la 22 decembrie 2026.</p>
      </PageHead>
      <Section>
        {NEWS.map(([id, title, items]) => (
          <section key={id} className="news">
            <h2>{title}</h2>
            <ul className="docs">
              {items.map(([date, label, path]) => (
                <li key={path}>
                  <Ext href={OFFICIAL + path}>{label}</Ext>
                  <span>{formatDate(date)}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="more">
          <Ext href={`${OFFICIAL}categorie/anunturi/`}>Toate anunțurile pe site-{'\u2060'}ul teatrului</Ext>
        </p>
      </Section>
    </>
  )
}
