import React from 'react'
import { Pic } from '../components/Pic'
import { getPhoto } from '../content'
import { type Lang, type Two } from '../i18n'

const STEPS: { when: Two; text: Two }[] = [
  {
    when: { ro: '1901', hu: '1901' },
    text: {
      ro: 'Kremer Sándor fondează trupa de teatru din Carei, cu un repertoriu mai ales de operete.',
      hu: 'Kremer Sándor megalapítja a nagykárolyi színtársulatot, amely főként operetteket játszik.',
    },
  },
  {
    when: { ro: '1907', hu: '1907' },
    text: {
      ro: 'Se construiește teatrul, sub îndrumarea maistrului Bede Antal, după planurile lui Kopecsek György. Are 200 de locuri și 26 de loje și poartă numele scriitorului careian Gaál József, născut în 1811.',
      hu: 'Bede Antal építőmester irányításával, Kopecsek György tervei alapján felépül a színház. 200 ülőhelye és 26 páholya van, és a nagykárolyi születésű író, Gaál József (sz. 1811) nevét viseli.',
    },
  },
  {
    when: { ro: '1920', hu: '1920' },
    text: {
      ro: 'Devine Teatrul Carmen Sylva. Trupa proprie se desființează, iar clădirea se închiriază pentru proiecții de filme.',
      hu: 'Carmen Sylva Színház lesz a neve. A saját társulat megszűnik, az épületet filmvetítésekre adják bérbe.',
    },
  },
  {
    when: { ro: 'după 1945', hu: '1945 után' },
    text: { ro: 'Primește numele de Teatru Popular.', hu: 'A Népszínház (Teatrul Popular) nevet kapja.' },
  },
  {
    when: { ro: '1953', hu: '1953' },
    text: {
      ro: 'O „modernizare” schimbă exteriorul și interiorul. Lojele sunt înlocuite cu un balcon și două rânduri de scaune, iar candelabrul dispare. Împreună cu lucrările din 1980, intervenția strică acustica sălii.',
      hu: 'Egy „korszerűsítés” kívül-belül átalakítja az épületet. A páholyok helyére erkély és két széksor kerül, a csillár eltűnik. Az 1980-as munkálatokkal együtt ez tönkreteszi a terem akusztikáját.',
    },
  },
  {
    when: { ro: '1990', hu: '1990' },
    text: {
      ro: 'Se opresc proiecțiile de film. Până atunci, sala găzduise în paralel teatru, concerte, spectacole școlare și cinematograf.',
      hu: 'Megszűnnek a filmvetítések. Addig a terem egyszerre adott helyet színháznak, koncerteknek, iskolai műsoroknak és mozinak.',
    },
  },
  {
    when: { ro: '15 septembrie 2008', hu: '2008. szeptember 15.' },
    text: {
      ro: 'Clădirea se închide, după ce părțile adăugate ulterior începuseră să se desprindă de corpul vechi.',
      hu: 'Az épületet bezárják, miután a később hozzáépített részek elkezdtek leválni az eredeti épületről.',
    },
  },
  {
    when: { ro: 'Astăzi', hu: 'Ma' },
    text: {
      ro: 'Teatrul găzduiește evenimentele mari ale Centrului Cultural, spectacolele Teatrului de Nord din Satu Mare și artiști aflați în turneu.',
      hu: 'A színház a Művelődési Központ nagy rendezvényeinek, a szatmárnémeti Északi Színház előadásainak és turnézó művészeknek ad otthont.',
    },
  },
]

export async function TheatrePage({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const [facade, stage, hall, boxes, view, balcony, curtain] = await Promise.all([1, 2, 3, 4, 5, 6, 7].map(getPhoto))
  return (
    <>
      <section className="theatre-top">
        <Pic className="theatre-img" eager lang={lang} photo={stage!} />
        <div className="theatre-title">
          <h1>{ro ? 'Teatrul Municipal' : 'A Városi Színház'}</h1>
        </div>
      </section>
      <section className="wrap split split-top theatre-intro">
        <div>
          <p className="big">
            {ro
              ? 'Ridicată în 1907, în stil secession, sala din Carei a fost gândită de Kopecsek György, arhitectul de al cărui nume se leagă și clădirea Filarmonicii din Oradea și teatre din Ungaria.'
              : 'Az 1907-ben, szecessziós stílusban emelt nagykárolyi színházat Kopecsek György tervezte, akinek nevéhez a nagyváradi filharmónia épülete és több magyarországi színház is fűződik.'}
          </p>
          <ol className="steps">
            {STEPS.map((s) => (
              <li key={s.when.ro}>
                <h2>{s.when[lang]}</h2>
                <p>{s.text[lang]}</p>
              </li>
            ))}
          </ol>
          <p className="todo">
            <strong>{ro ? 'De completat:' : 'Kiegészítendő:'}</strong>{' '}
            {ro
              ? 'anul redeschiderii, datele restaurării, numărul actual de locuri și condițiile de acces pentru persoanele cu dizabilități.'
              : 'az újranyitás éve, a felújítás adatai, a mai férőhelyek száma és az akadálymentes megközelítés feltételei.'}
          </p>
        </div>
        <Pic className="facade" lang={lang} photo={facade!} sizes="(min-width:900px) 560px, 100vw" />
      </section>
      <section aria-label={ro ? 'Fotografii din teatru' : 'Fényképek a színházról'} className="wrap mosaic">
        <Pic className="m-a" lang={lang} photo={hall!} sizes="(min-width:900px) 800px, 100vw" />
        <Pic className="m-b" lang={lang} photo={view!} sizes="(min-width:900px) 400px, 50vw" />
        <Pic className="m-c" lang={lang} photo={curtain!} sizes="(min-width:900px) 400px, 50vw" />
        <Pic className="m-d" lang={lang} photo={boxes!} sizes="(min-width:900px) 600px, 100vw" />
        <Pic className="m-e" lang={lang} photo={balcony!} sizes="(min-width:900px) 600px, 100vw" />
      </section>
    </>
  )
}
