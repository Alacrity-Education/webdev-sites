import React from 'react'
import { CallButton, Missing, PageHead } from '@/components/Bits'
import { brands, published } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Întrebări frecvente',
  'Ce geamuri schimbăm, dacă venim la dumneavoastră, ce garanție are montajul și cum se face decontarea prin asigurare.',
)

const questions: { q: string; a: React.ReactNode }[] = [
  {
    q: 'Ce geamuri schimbați și la ce mașini?',
    a: <p>Parbrize, geamuri laterale și lunete, pentru orice tip de autoturism, pentru camioane și autocare.</p>,
  },
  {
    q: 'Puteți veni la mine?',
    a: (
      <p>
        Da, la cerere, când există condiții de montaj. Mergem la domiciliul sau la service-⁠ul clientului, în București și în
        împrejurimi, de comun acord.
      </p>
    ),
  },
  {
    q: 'Se plătește ceva pentru că veniți la mine?',
    a: <p>Nu percepem nicio taxă pentru acest lucru. Condiția a fost publicată în {published}; confirmați-⁠o la telefon.</p>,
  },
  {
    q: 'Lucrați sâmbăta?',
    a: (
      <p>
        Doar cu service-⁠ul mobil, între <span className="nb">9:00 și 13:00</span>. Programul a fost publicat în {published};
        sunați înainte.
      </p>
    ),
  },
  {
    q: 'Pot veni cu parbrizul meu?',
    a: (
      <p>
        Da. Garanția pentru montaj este de <span className="nb">4 luni</span> cu parbrizul clientului și de{' '}
        <span className="nb">2 ani</span> cu parbrizul nostru, dacă montarea este făcută de echipele noastre. Condițiile au fost
        publicate în {published}; confirmați-⁠le la telefon.
      </p>
    ),
  },
  {
    q: 'Ce mărci de parbrize aveți?',
    a: <p>{brands.join(', ')}. Lista este din {published}; întrebați ce marcă este disponibilă pentru mașina dumneavoastră.</p>,
  },
  {
    q: 'Se poate plăti prin asigurare?',
    a: (
      <>
        <p>Da, facem decontare directă a daunelor. Sunați înainte, ca să aflați dacă lucrăm cu asigurătorul dumneavoastră.</p>
        <Missing>actele necesare pentru decontarea directă. Până atunci, întrebați la telefon.</Missing>
      </>
    ),
  },
]

export default function Page() {
  return (
    <>
      <PageHead title="Întrebări frecvente" />
      <div className="wrap block faq">
        {questions.map((x) => (
          <section key={x.q}>
            <h2>{x.q}</h2>
            <div>{x.a}</div>
          </section>
        ))}
        <section>
          <h2>Aveți altă întrebare?</h2>
          <div>
            <p>
              <CallButton />
            </p>
          </div>
        </section>
      </div>
    </>
  )
}
