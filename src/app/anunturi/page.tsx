import React from 'react'
import { pageMeta } from '@/site/meta'
import { Docs, Ext, PageHead, Section } from '@/site/parts'

export const metadata = pageMeta(
  '/anunturi',
  'Concursuri și licitații',
  'Anunțurile Teatrului „Vasilache” din Botoșani: concursuri pentru posturi, examene de promovare, licitații și contracte.',
)
const ALL = 'https://teatrulvasilache.ro/anunt.html'

export default function Announcements() {
  return (
    <>
      <PageHead title="Concursuri și licitații">
        <p>
          Documentele se deschid de pe site-{'\u2060'}ul oficial al teatrului. Bugetele și rapoartele sunt la{' '}
          <a href="/financiar">Financiar</a>.
        </p>
      </PageHead>
      <Section title="2026">
        <h3>Post vacant: referent de specialitate marketing</h3>
        <p>
          Concurs pentru un post unic, gradul profesional III, pe durată determinată de un an. Dosarele se
          depun la sediul teatrului <strong>până la 29 decembrie 2026, ora 13:00</strong>. Proba scrisă este la
          11 ianuarie 2027, iar interviul la 15 ianuarie 2027. Condițiile și actele necesare sunt în anunț.
        </p>
        <Docs
          items={[
            [
              'Anunțul de concurs (PDF)',
              'anunturi/2026/Teatrul Vasilache_anunt organizare concurs referent specialitate marketing_grad prof III.pdf',
            ],
          ]}
        />
        <h3>Promovare în grade profesionale</h3>
        <p>
          Examen pentru actori și operator lumini sunet, încheiat în noiembrie 2026. Rezultatele sunt pe{' '}
          <Ext href={ALL}>pagina de anunțuri a site-{'\u2060'}ului oficial</Ext>.
        </p>
        <Docs items={[['Anunțul de examen (PDF)', 'anunturi/2026/Anunt exament promovare in grade profesionale.pdf']]} />
      </Section>
      <Section title="2025" tint>
        <h3>Licitații publice pentru vânzarea de mijloace fixe</h3>
        <Docs
          items={[
            ['Anunț de licitație, al treilea (PDF)', 'anunturi/2025/anuntlicitatie1410.pdf'],
            ['Anunț de licitație, al doilea (PDF)', 'anunturi/2025/anuntlicitatie0910.pdf'],
            ['Anunț de licitație, primul (PDF)', 'anunturi/2025/anuntlicitatie.pdf'],
          ]}
        />
        <h3>Contracte de achiziție publică</h3>
        <Docs
          items={[
            ['Contract de achiziție publică (PDF)', 'anunturi/2025/contract2.pdf'],
            ['Contract de achiziție publică, anterior (PDF)', 'anunturi/2025/contract.pdf'],
          ]}
        />
      </Section>
      <Section title="Arhiva">
        <p>
          Rezultatele concursurilor și anunțurile din anii trecuți rămân pe{' '}
          <Ext href={ALL}>pagina de anunțuri a site-{'\u2060'}ului oficial</Ext>.
        </p>
      </Section>
    </>
  )
}
