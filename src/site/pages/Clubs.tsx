import Link from 'next/link'
import React from 'react'
import { Pic } from '../components/Pic'
import { getPhoto } from '../content'
import { EMAIL, eventPath, PHONE, type Lang } from '../i18n'
import { ANCHORS } from '../nav'
import { CLUBS } from './copy'

const PLAYS: [string, string, string][] = [
  ['Morcoveață', 'iunie 2012', '2012. június'],
  ['ONIR-ICON', 'septembrie 2012', '2012. szeptember'],
  ['Imagine… Lennon', 'decembrie 2012', '2012. december'],
  ['NeBunica de Crăciun', 'decembrie 2012', '2012. december'],
  ['Cum e (cu) dragostea?', 'martie 2013', '2013. március'],
  ['Anii 80… What a feeling!', 'mai 2013', '2013. május'],
  ['Mica poveste din marele regat', 'iulie 2013', '2013. július'],
  ['Ielele sau… NuIelele', 'mai 2014', '2014. május'],
  ['Cântăreața cheală', 'aprilie 2015', '2015. április'],
]

export async function ClubsPage({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const yard = await getPhoto(8)
  return (
    <>
      <div className="wrap page-head">
        <h1>{ro ? 'Cercurile centrului' : 'A központ szakkörei'}</h1>
        <p className="intro">
          {ro
            ? 'Opt cercuri de muzică, dans și teatru, în română și în maghiară. Șapte apar ca gratuite pe afișul centrului; la chitară, taxa nu este precizată. Înscrierile se fac la sediu.'
            : 'Nyolc zenei, tánc- és színjátszó kör, románul és magyarul. Hét közülük a központ plakátja szerint ingyenes; a gitárkör díjáról nincs adat. Jelentkezni a székhelyen lehet.'}
        </p>
      </div>
      <ul className="wrap cards cards-clubs">
        {CLUBS.map((c) => (
          <li className="card" id={c.id[lang]} key={c.id.ro}>
            <div className="card-text">
              <h2 className={`h3 petal tone-${c.tone}`}>{c.name[lang]}</h2>
              {c.lead && (
                <p>
                  {c.group && <strong>{c.group}, </strong>}
                  {ro ? 'coordonator ' : 'vezető: '}
                  {c.lead}
                </p>
              )}
              <p>{c.seen[lang]}</p>
              {c.fee && (
                <p>
                  <strong>{ro ? 'Cost: ' : 'Díj: '}</strong>
                  {c.fee[lang]}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
      <section className="sec wrap split" id={ANCHORS.enrol[lang]}>
        <div>
          <h2>{ro ? 'Cum te înscrii' : 'Jelentkezés'}</h2>
          <p>
            {ro
              ? 'Vino la sediu, pe strada Iuliu Maniu nr. 12–14, sau întreabă întâi la telefon '
              : 'Jöjjön el a székhelyre (Iuliu Maniu utca 12–14.), vagy érdeklődjön előbb telefonon: '}
            <a href={PHONE.href}>{PHONE.label}</a>
            {ro ? ' ori pe e-mail la ' : ', illetve e-mailben: '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
          <p className="todo">
            <strong>{ro ? 'De completat:' : 'Kiegészítendő:'}</strong>{' '}
            {ro
              ? 'orarul și grupele pentru 2026–2027. Lista cercurilor vine dintr-un afiș nedatat de pe site-ul oficial, completată cu anunțurile din 2025 și 2026. Cercul de chitară apare doar în anunțuri, deci întreabă dacă și el este gratuit.'
              : 'a 2026–2027-es órarend és a csoportok. A szakkörök listája a hivatalos oldal dátum nélküli plakátjáról származik, a 2025-ös és 2026-os közleményekkel kiegészítve. A gitárkör csak a közleményekben szerepel, ezért érdemes megkérdezni, hogy az is ingyenes-e.'}
          </p>
          <p>
            {ro
              ? 'Vara, copiii între 7 și 15 ani pot încerca câte un atelier pe săptămână la '
              : 'Nyáron a 7–15 évesek hetente egy-egy műhelyt próbálhatnak ki az '}
            <Link href={eventPath('active-holiday-2026')[lang]}>Active Holiday</Link>
            {ro
              ? '. În 2026 au fost șase ateliere, inclusiv de desen, cu Fastus József.'
              : ' programban. 2026-ban hat műhely volt, köztük rajz Fastus Józseffel.'}
          </p>
        </div>
        <Pic className="photo" lang={lang} photo={yard} />
      </section>
      <section className="sec tint">
        <div className="wrap split split-top">
          <div>
            <h2>{ro ? 'Trupa M.E.E.M.' : 'A M.E.E.M. társulat'}</h2>
            <p>
              {ro
                ? 'Cercul de teatru în limba română a pornit în martie 2012, cu Adrian Ștefănuți, ca alternativă la educația formală. Într-un modul de patru până la șase luni, tinerii lucrează arta actorului, dicția, mișcarea scenică, improvizația și machiajul, apoi construiesc împreună un spectacol.'
                : 'A román nyelvű színjátszó kör 2012 márciusában indult Adrian Ștefănuți vezetésével, a formális oktatás alternatívájaként. Egy négy–hat hónapos modulban a fiatalok színészmesterséget, beszédtechnikát, színpadi mozgást, improvizációt és sminket tanulnak, majd közösen előadást hoznak létre.'}
            </p>
            <p>
              {ro
                ? 'Numele M.E.E.M. a apărut în noiembrie 2012, când trupa de liceeni a fost invitată la festivalul SPOT. În septembrie 2015, la „Histrioniada Liceenilor” din Cluj-Napoca, trupa a luat trei premii: cel mai bun actor, premiul special al juriului și premiul al III-lea.'
                : 'A M.E.E.M. név 2012 novemberében született, amikor a középiskolás csapatot meghívták a SPOT fesztiválra. 2015 szeptemberében a kolozsvári „Histrioniada Liceenilor” fesztiválon három díjat nyertek: a legjobb színész díját, a zsűri különdíját és a harmadik díjat.'}
            </p>
            <p>
              {ro
                ? 'Repetiții: vineri 16.00–18.30 și sâmbătă 10.00–13.00. Orarul apare pe site-ul oficial fără dată, deci merită confirmat la telefon.'
                : 'Próbák: péntek 16.00–18.30 és szombat 10.00–13.00. Az órarend dátum nélkül szerepel a hivatalos oldalon, ezért érdemes telefonon egyeztetni.'}
            </p>
          </div>
          <div>
            <h3>{ro ? 'Spectacole 2012–2015' : 'Előadások 2012–2015'}</h3>
            <ul className="rows">
              {PLAYS.map(([t, a, b]) => (
                <li key={t}>
                  <span lang="ro">{t}</span>
                  <span>{ro ? a : b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
