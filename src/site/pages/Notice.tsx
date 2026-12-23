import React from 'react'
import { Ext } from '../components/Ext'
import { OFFICIAL, type Lang } from '../i18n'

export function NoticePage({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <div className="wrap page-head">
        <h1>{ro ? 'Despre această propunere' : 'A javaslatról'}</h1>
      </div>
      <section className="wrap prose prose-last">
        <h2>{ro ? 'Ce este acest site' : 'Mi ez az oldal?'}</h2>
        <p>
          {ro
            ? 'Este o propunere de redesign făcută de Alacrity. Nu este site-ul oficial al Centrului Cultural Carei. Pentru informații oficiale, folosește '
            : 'Az Alacrity által készített redesign-javaslat. Nem a Nagykárolyi Művelődési Központ hivatalos honlapja. Hivatalos információkért látogasson el ide: '}
          <Ext href={OFFICIAL} lang={lang}>
            www.culturacarei.ro
          </Ext>
        </p>
        <h2>{ro ? 'De unde vin informațiile' : 'Honnan származnak az adatok?'}</h2>
        <p>
          {ro
            ? 'Textele și fotografiile provin de pe site-ul oficial. Textele au fost scurtate, iar o parte din traducerile în maghiară ne aparțin.'
            : 'A szövegek és fényképek a hivatalos oldalról származnak. A szövegeket lerövidítettük, a magyar fordítások egy része a miénk.'}
        </p>
        <p>
          {ro
            ? 'Drepturile asupra fotografiilor aparțin instituției și autorilor lor. Afișele spectacolelor nu sunt reproduse, pentru că aparțin și teatrelor partenere. Spațiile marcate „De completat” arată ce urmează să completeze instituția.'
            : 'A fényképek jogai az intézményt és a szerzőket illetik. Az előadások plakátjait nem közöljük, mert azok a partnerszínházakat is illetik. A „Kiegészítendő” jelölés azt mutatja, amit az intézmény még kiegészít.'}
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
