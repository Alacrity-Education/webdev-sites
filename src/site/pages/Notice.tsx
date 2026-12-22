import React from 'react'
import { OFFICIAL, type Lang } from '../i18n'

export function NoticePage({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <div className="wrap page-head">
        <h1>{ro ? 'Despre această propunere' : 'A javaslatról'}</h1>
      </div>
      <section className="wrap prose">
        <h2>{ro ? 'Ce este acest site' : 'Mi ez az oldal?'}</h2>
        <p>
          {ro
            ? 'Este o propunere de redesign făcută de Alacrity. Nu este site-ul oficial al Centrului Cultural Carei. Pentru informații oficiale, folosește '
            : 'Az Alacrity által készített redesign-javaslat. Nem a Nagykárolyi Művelődési Központ hivatalos honlapja. Hivatalos információkért látogasson el ide: '}
          <a href={OFFICIAL}>www.culturacarei.ro</a>.
        </p>
        <h2>{ro ? 'De unde vin informațiile' : 'Honnan származnak az adatok?'}</h2>
        <p>
          {ro
            ? 'Textele, afișele și fotografiile provin de pe site-ul oficial, consultat pe 22 decembrie 2026. Textele au fost rescrise mai scurt. Acolo unde instituția nu publicase o versiune în maghiară, traducerea ne aparține.'
            : 'A szövegek, plakátok és fényképek a hivatalos oldalról származnak (2026. december 22-i állapot). A szövegeket lerövidítettük. Ahol az intézmény nem tett közzé magyar változatot, ott a fordítás a miénk.'}
        </p>
        <p>
          {ro
            ? 'Drepturile asupra afișelor și fotografiilor aparțin instituției, teatrelor partenere și autorilor lor. Spațiile marcate „De completat” arată ce nu am găsit publicat.'
            : 'A plakátok és fényképek jogai az intézményt, a partnerszínházakat és a szerzőket illetik. A „Kiegészítendő” jelölés azt mutatja, amit nem találtunk közzétéve.'}
        </p>
        <h2>{ro ? 'Datele tale' : 'Az Ön adatai'}</h2>
        <p>
          {ro
            ? 'Site-ul nu are formulare, conturi, plăți, module cookie sau statistici de trafic proprii. Nu vindem bilete aici.'
            : 'Az oldalon nincsenek űrlapok, fiókok, fizetés, sütik vagy saját látogatottsági statisztikák. Jegyeket itt nem árulunk.'}
        </p>
      </section>
    </>
  )
}
