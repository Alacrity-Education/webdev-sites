import Link from 'next/link'
import React from 'react'
import { Pic } from '../components/Pic'
import { getPhoto } from '../content'
import { eventPath, ROUTES, type Lang } from '../i18n'
import { ANCHORS } from '../nav'

export async function AboutPage({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const [yard, castle, trio, still] = await Promise.all([10, 11, 12, 13].map(getPhoto))
  return (
    <>
      <div className="wrap page-head">
        <h1>
          {ro ? 'Casa de Cultură și teatrul, împreună' : 'A művelődési ház és a színház együtt'}
        </h1>
        <p className="intro">
          {ro
            ? 'Centrul Cultural al Municipiului Carei reunește Casa de Cultură și Teatrul Municipal, pe strada Iuliu Maniu.'
            : 'A Nagykárolyi Művelődési Központ a művelődési házat és a Városi Színházat fogja össze a Iuliu Maniu utcában.'}
        </p>
      </div>
      <div className="wrap">
        <Pic className="photo wide" eager lang={lang} photo={yard!} />
      </div>
      <section className="sec wrap prose">
        <h2>{ro ? 'Patruzeci de ani la castel' : 'Negyven év a kastélyban'}</h2>
        <p>
          {ro
            ? 'Casa de Cultură a luat ființă la începutul anilor 1950. Timp de 40 de ani a funcționat în Castelul Károlyi, alături de Clubul Elevilor, Muzeul Orășenesc și Biblioteca Orășenească.'
            : 'A művelődési ház az 1950-es évek elején jött létre. Negyven éven át a Károlyi-kastélyban működött a Diákklub, a Városi Múzeum és a Városi Könyvtár mellett.'}
        </p>
        <p>
          {ro
            ? 'La mijlocul anilor 1990 s-a mutat în imediata apropiere a Teatrului Municipal, într-o clădire care fusese, între 1920 și 1940, sală de cazinou a ofițerilor. Astăzi folosește clădirea din strada Iuliu Maniu nr. 12–14 și formează, împreună cu teatrul, Centrul Cultural.'
            : 'Az 1990-es évek közepén a Városi Színház közvetlen közelébe költözött, egy olyan épületbe, amely 1920 és 1940 között tiszti kaszinó volt. Ma a Iuliu Maniu utca 12–14. szám alatti épületet használja, és a színházzal együtt alkotja a Művelődési Központot.'}
        </p>
        <h2>{ro ? 'Generația Castelanii' : 'A Castelanii nemzedékei'}</h2>
        <p>
          {ro
            ? 'Balet, dans modern, dans popular, teatru de amatori, muzică veche, muzică ușoară: cercurile au format generații de tineri din Carei și din împrejurimi. Cea mai cunoscută formație, Castelanii, a dus numele orașului în turnee naționale și internaționale, cu spectacole de estradă în toată țara.'
            : 'Balett, modern tánc, néptánc, amatőr színjátszás, régizene, könnyűzene: a körök nagykárolyi és környékbeli fiatalok nemzedékeit nevelték. A legismertebb együttes, a Castelanii hazai és nemzetközi turnékon vitte hírét a városnak, esztrádműsorokkal országszerte.'}
        </p>
        <p>
          {ro ? 'În decembrie 2025, concertul ' : '2025 decemberében a '}
          <Link href={eventPath('castelanii-timeless')[lang]}>Castelanii Timeless</Link>
          {ro
            ? ' a adus patru generații de „castelani” pe aceeași scenă. Potrivit site-ului oficial, instituția este frecventată de peste 300 de tineri.'
            : ' koncert négy generációt hozott össze egy színpadon. A hivatalos oldal szerint az intézményt több mint 300 fiatal látogatja.'}
        </p>
        <p>
          <Link className="btn" href={ROUTES.clubs[lang]}>
            {ro ? 'Cercurile de azi' : 'A mai szakkörök'}
          </Link>
        </p>
      </section>
      <section className="sec tint" id={ANCHORS.photos[lang]}>
        <div className="wrap">
          <h2>{ro ? 'Fotografii din 2016' : 'Fényképek 2016-ból'}</h2>
          <p className="intro">
            {ro
              ? 'Cele trei fotografii din galeria site-ului oficial, publicate în martie 2016.'
              : 'A hivatalos oldal galériájának három fényképe, amelyek 2016 márciusában jelentek meg.'}
          </p>
          <div className="photos">
            <figure>
              <Pic className="photo" lang={lang} photo={castle!} />
              <figcaption>
                {ro
                  ? 'Concert de muzică veche cu Ansamblul Flauto Dolce, la Castelul din Carei.'
                  : 'A Flauto Dolce együttes régizenei koncertje a nagykárolyi kastélyban.'}
              </figcaption>
            </figure>
            <figure>
              <Pic className="photo" lang={lang} photo={trio!} />
              <figcaption>
                {ro ? 'Concert Sárik Péter Trio.' : 'A Sárik Péter Trió koncertje.'}
              </figcaption>
            </figure>
            <figure>
              <Pic className="photo" lang={lang} photo={still!} />
              <figcaption>
                {ro
                  ? 'Covată de lemn cu grâu, trandafir și ștergar brodat.'
                  : 'Fateknő búzakalászokkal, rózsával és hímzett kendővel.'}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="sec wrap prose">
        <h2>{ro ? 'Pentru cine lucrăm' : 'Kinek szól a munkánk'}</h2>
        <p>
          {ro
            ? 'Centrul se adresează atât publicului statornic, cât și celui pe care abia îl formează, ținând cont de vârstă, de mediul urban sau rural și de apartenența etnică. Programul se joacă în română și în maghiară. Un loc aparte îl au vizitatorii veniți pentru turism cultural.'
            : 'A központ a törzsközönséghez és a jövő közönségéhez egyaránt szól, figyelembe véve az életkort, a városi vagy falusi környezetet és a nemzetiségi hovatartozást. A műsor románul és magyarul zajlik. Külön figyelmet kapnak a kulturális turizmus révén érkező látogatók.'}
        </p>
        <p>
          <Link href={ROUTES.theatre[lang]}>
            {ro ? 'Citește și povestea teatrului' : 'Olvassa el a színház történetét is'}
          </Link>
        </p>
        <p className="todo">
          <strong>{ro ? 'De completat:' : 'Kiegészítendő:'}</strong>{' '}
          {ro
            ? 'conducerea și echipa instituției, documentele de interes public.'
            : 'az intézmény vezetősége és csapata, a közérdekű dokumentumok.'}
        </p>
      </section>
    </>
  )
}
