import type { Metadata } from 'next'
import React from 'react'
import { Out, PageHead } from '@/components/Bits'
import { company, pages } from '@/site/company'

export const metadata: Metadata = {
  title: 'Proiect POSCCE',
  description: 'Proiect cofinanțat prin Fondul European de Dezvoltare Regională: accesul firmei Paneuro la broadband și servicii conexe, 2014.',
}

const img = 'https://www.adpaneuro.ro/public/images/'
const rows: [string, React.ReactNode][] = [
  ['Beneficiar', company.legal],
  ['Program', 'Programul Operațional Sectorial „Creșterea Competitivității Economice” (POS CCE)'],
  ['Axa prioritară III', '„Tehnologia Informației și Comunicațiilor pentru sectoarele privat și public”'],
  ['Domeniul major de intervenție 1', '„Susținerea utilizării tehnologiei informației și comunicațiilor”'],
  ['Operațiunea 1', '„Sprijinirea accesului la Internet și la serviciile conexe”'],
  ['Asistența nerambursabilă', 'Fondul European de Dezvoltare Regională și bugetul de stat'],
  [
    'Schema de ajutor de stat',
    'Ordinul ministrului economiei și finanțelor nr. 632/2008 pentru modificarea schemei „Ajutor de minimis pentru sprijinirea întreprinderilor mici și mijlocii în vederea accesului la broadband și la serviciile conexe”, cu modificările și completările ulterioare',
  ],
  ['Contract de finanțare', 'nr. 2TIC3.1.1/2111/30.06.2014'],
  ['Începerea proiectului', '30 iunie 2014'],
  ['Durata de implementare', '3 luni'],
  ['Locația', 'Regiunea Sud Muntenia, județul Argeș: Pitești, str. Frații Golești nr. 95, și comuna Căteasca, sat Recea nr. 110 C'],
  [
    'Obiectiv',
    'Modernizarea conexiunii de internet broadband și achiziția de echipamente TIC, pentru operațiuni mai bune de service și de reparații auto',
  ],
]
const money: [string, string][] = [
  ['Valoarea totală', '129.514,28 lei'],
  ['Valoarea eligibilă', '86.382,00 lei'],
  ['din care: FEDR', '63.454,49 lei'],
  ['din care: bugetul național', '14.289,31 lei'],
  ['din care: beneficiarul', '8.638,20 lei'],
  ['Valoarea neeligibilă', '43.132,28 lei'],
]

export default function Project() {
  return (
    <>
      <PageHead title="Proiect POSCCE">
        <p>
          „Accesul {company.legal} la broadband și servicii conexe”, proiect cofinanțat prin Fondul European de Dezvoltare
          Regională.
        </p>
        <ul className="eu">
          {/* eslint-disable @next/next/no-img-element */}
          <li>
            <img alt="Uniunea Europeană" height={154} src={`${img}ue.png`} width={200} />
          </li>
          <li>
            <img alt="Guvernul României" height={170} src={`${img}gv.png`} width={202} />
          </li>
          <li>
            <img alt="Instrumente Structurale 2007-2013" height={160} src={`${img}i.png`} width={160} />
          </li>
        </ul>
        <p>„Investiții pentru viitorul dumneavoastră”</p>
      </PageHead>

      <section className="wrap block">
        <h2>Datele proiectului</h2>
        <dl className="rows">
          {rows.map(([k, v]) => (
            <React.Fragment key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </React.Fragment>
          ))}
        </dl>
      </section>

      <section className="tint">
        <div className="wrap block">
          <h2>Valoarea proiectului</h2>
          <dl className="rows money">
            {money.map(([k, v]) => (
              <React.Fragment key={k}>
                <dt>{k}</dt>
                <dd className="nb">{v}</dd>
              </React.Fragment>
            ))}
          </dl>
          <p className="source">
            Sursa: <Out href={pages.projectDetails}>prezentarea proiectului</Out> de pe site-⁠ul firmei, citită la 22 decembrie
            2026.
          </p>
        </div>
      </section>

      <section className="wrap block">
        <h2>Autorități</h2>
        <p>Autoritatea de Management pentru POS CCE: Ministerul Fondurilor Europene.</p>
        <p>Organismul Intermediar: Agenția pentru Dezvoltare Regională Sud Muntenia.</p>
        <p>
          Despre celelalte programe operaționale cofinanțate de Uniunea Europeană:{' '}
          <Out href="http://www.fonduri-ue.ro/">www.fonduri-ue.ro</Out>
        </p>
        <p>„Conținutul acestui material nu reprezintă în mod obligatoriu poziția oficială a Uniunii Europene sau a Guvernului României”</p>
      </section>
    </>
  )
}
