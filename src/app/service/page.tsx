import type { Metadata } from 'next'
import React from 'react'
import { PageHead, Photo, Tel } from '@/components/Bits'
import { company, makes } from '@/site/company'

export const metadata: Metadata = {
  title: 'Service',
  description: 'Service pentru autocamioane, remorci, semiremorci și autoturisme, și reparații pe asigurare, în Gilău, județul Cluj.',
}

const trucks = [
  ['Cabină și șasiu', ['Centrări de cabine', 'Redresări de șasiu', 'Tinichigerie și vopsitorie']],
  [
    'Motor și transmisie',
    [
      'Reparații capitale sau reglaje de motor',
      'Ambreiaj și cutie de viteze, manuală sau automată',
      'Transmisii cardanice, diferențiale, transmisii finale',
    ],
  ],
  [
    'Frâne, suspensie, electric',
    [
      'Sistem de frânare: componente de aer și mecanice',
      'Reparații și întreținere a suspensiei',
      'Echipament electric și electronic',
    ],
  ],
  ['Întreținere', ['Întreținere și mentenanță generală', 'Schimburi de ulei, filtre, antigel și alte fluide']],
] as const

export default function Service() {
  return (
    <>
      <PageHead title="Service">
        <p>Pentru o programare sau o ofertă, sunați la atelier.</p>
        <Tel className="button" to={company.office}>
          Atelier:{' '}
        </Tel>
        <ul className="jump">
          <li><a href="#autocamioane">Autocamioane</a></li>
          <li><a href="#marci">Mărci de camioane</a></li>
          <li><a href="#remorci">Remorci și semiremorci</a></li>
          <li><a href="#autoturisme">Autoturisme</a></li>
          <li><a href="#asigurare">Reparații pe asigurare</a></li>
        </ul>
      </PageHead>

      <section className="wrap split block" id="autocamioane">
        <div>
          <h2>Service autocamioane</h2>
          <div className="works">
            {trucks.map(([title, items]) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul className="dots">
                  {items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p>
            Atelierul are parteneriate cu furnizori de piese, pentru un preț competitiv al reparației. Puteți cere ofertă și
            numai pentru manoperă.
          </p>
        </div>
        <Photo name="cabina-rabatata" sizes="(min-width: 900px) 500px, 100vw" />
      </section>

      <section className="tint" id="marci">
        <div className="wrap block">
          <h2>Mărci de camioane</h2>
          <ul className="makes">
            {makes.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <p>
            Firma arată pe site-ul ei că a fost aleasă furnizor de servicii și reparații de Volvo România, Mercedes, DAF, MAN,
            Renault, Scania, Iveco și alți producători.
          </p>
        </div>
      </section>

      <section className="wrap split block" id="remorci">
        <div>
          <h2>Service remorci și semiremorci</h2>
          <p>Revizie și reparații, indiferent de marcă.</p>
          <ul className="dots">
            <li>Orice tip de sudură</li>
            <li>Vopsire completă a remorcii sau semiremorcii</li>
            <li>Confecționare de stâlpi pentru semiremorcă</li>
            <li>Îndreptarea panourilor frontale</li>
            <li>Repararea sau înlocuirea podelelor la semiremorci frigotehnice</li>
            <li>Repararea structurii</li>
            <li>Repararea sau înlocuirea plăcii pentru cuiul de tractare</li>
          </ul>
        </div>
        <Photo name="hala-semiremorca" sizes="(min-width: 900px) 500px, 100vw" />
      </section>

      <section className="wrap split block" id="autoturisme">
        <div>
          <h2>Service autoturisme</h2>
          <p>
            Atelierul are o divizie pentru autoturisme, pornită din contractele cu firme pentru întreținerea și reparația
            parcurilor auto.
          </p>
          <p>Lucrează atât pentru persoane juridice, cât și pentru persoane fizice, cu aceleași standarde de calitate.</p>
        </div>
        <Photo name="autoutilitara" sizes="(min-width: 900px) 500px, 100vw" />
      </section>

      <section className="wrap split block" id="asigurare">
        <div>
          <h2>Reparații pe asigurare</h2>
          <p>Firma arată că lucrează cu toate societățile de asigurare din România, ca vehiculul să stea cât mai puțin în reparație.</p>
          <p>Discuția dintre asigurător și furnizorul de piese o poartă atelierul, nu clientul.</p>
          <p>Înainte să veniți, confirmați la telefon pentru asigurătorul dvs.</p>
        </div>
        <Photo name="reparatie-cabina" sizes="(min-width: 900px) 500px, 100vw" />
      </section>

      <section className="tint">
        <div className="wrap block">
          <h2>Echipa și garanția</h2>
          <p>
            Firma se prezintă ca service autorizat de autocamioane și autoturisme. Echipa are 25 de specialiști în
            centrări, redresări de cabine și șasiuri și vopsitorie. Fiecare reparație este însoțită de un certificat de garanție.
          </p>
          <p className="source">
            Sursa: prima pagină a <a href="https://www.automobileviena.ro/">site-ului oficial</a>, citită la 22 decembrie 2026.
            Pagina nu spune din ce an este numărul de angajați.
          </p>
        </div>
      </section>
    </>
  )
}
