import React from 'react'
import { pageMeta } from '@/site/meta'
import { OFFICIAL, RESERVATIONS } from '@/site/nav'
import { Ext, PageHead, Section } from '@/site/parts'

export const metadata = pageMeta(
  '/regulament',
  'Regulament pentru spectatori',
  'Regulile de participare la spectacolele Teatrului „Tudor Vianu” din Giurgiu: rezervări, reduceri, vârstă, acces în sală.',
)

const RULES: [string, string[]][] = [
  ['Rezervări', [
    'Rezervarea se face pe site-ul teatrului sau la telefonul de rezervări.',
    'Biletele rezervate se ridică de la casa de bilete cu cel puțin 15 minute înainte de începere. Altfel, rezervarea se anulează.',
  ]],
  ['Reduceri', [
    'Elevii, studenții și pensionarii au reducere, în limita locurilor disponibile. La fel și copiii preșcolari de peste 3 ani.',
    'Biletele cu reducere se cumpără numai de la casa de bilete, cu un document justificativ, care se arată și la controlul biletelor.',
  ]],
  ['Persoane cu dizabilități', [
    'Copiii cu handicap, adulții cu handicap grav și accentuat și însoțitorii lor intră gratuit, cu bilet onorific, în limita locurilor disponibile.',
    'Adulții cu handicap mediu și ușor au aceleași reduceri ca elevii, studenții și pensionarii.',
    'Biletele se iau numai de la agenția teatrului, pe baza documentului justificativ, care se arată și la intrare.',
  ]],
  ['Vârstă', [
    'Copiii sub 3 ani nu au acces în sălile de spectacol.',
    'Dacă un spectacol nu este recomandat unei vârste, avertismentul apare pe afiș și pe site-ul teatrului, iar accesul poate fi refuzat.',
  ]],
  ['Intrarea în sală', [
    'După ora scrisă pe bilet nu se mai intră în sală. Fac excepție spectacolele cu pauză, la care se poate intra în pauză.',
    'Biletul nefolosit din cauza întârzierii nu se rambursează și nu este valabil la altă dată.',
    'Garderoba este gratuită.',
  ]],
  ['Nu sunt permise', [
    'Fotografierea, filmarea sau înregistrarea spectacolelor fără acordul conducerii.',
    'Folosirea telefonului mobil în timpul spectacolului.',
    'Fumatul în clădire, inclusiv țigările electronice.',
    'Alimentele, băuturile alcoolice, colorate sau carbogazoase în sală.',
    'Accesul animalelor și al persoanelor în stare de ebrietate.',
    'Lanternele, laserele, obiectele ascuțite sau contondente, substanțele toxice și armele.',
  ]],
  ['Schimbări în program', [
    'Dacă un actor se îmbolnăvește sau apare un caz de forță majoră, programul se poate schimba. Biletele vândute pot fi rambursate sau schimbate pentru altă dată.',
    'La spectacole, publicul poate fi filmat sau fotografiat de persoane autorizate de teatru, în scop promoțional.',
  ]],
]
const join = (s: string) => s.replaceAll('site-ul', 'site-\u2060ul')

export default function Page() {
  return (
    <>
      <PageHead title="Regulament pentru spectatori">
        <p>Pe scurt, regulile oficiale de participare la spectacole și evenimente.</p>
      </PageHead>
      <Section>
        {RULES.map(([title, items]) => (
          <React.Fragment key={title}>
            <h2>{title}</h2>
            <ul className="list" style={{ marginBottom: '2.25rem' }}>
              {items.map((i) => (
                <li key={i}>{join(i)}</li>
              ))}
            </ul>
          </React.Fragment>
        ))}
        <p>
          Întrebări: <a href={RESERVATIONS.href}>{RESERVATIONS.label}</a>.
        </p>
        <p className="more">
          <Ext href={`${OFFICIAL}/regulament-oficial-de-participare`}>Textul integral al regulamentului</Ext>
        </p>
      </Section>
    </>
  )
}
