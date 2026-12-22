import { city, mails, places } from '@content/contact'
import { Mail, Out, Tel } from '@/components/Bits'
import { Status } from '@/components/Status'
import { NAMES } from '@/site/names'
import { href, pick, type Lang } from '@/site/routes'

import { Hours, ServiceList } from './Service'
import { Kinds } from './Shop'

/** Who answers which number: the same five lines as on the official Contact page. */
export const Directory = ({ lang }: { lang: Lang }) => {
  const x = pick(lang)
  const lines = [
    ['service', x('Service', 'Szerviz'), places.service],
    ['itp', x('ITP', 'Műszaki vizsga (ITP)'), places.service],
    ['import', x('Piese import', 'Import alkatrészek'), places.shop],
    ['dacia', x('Piese Dacia', 'Dacia alkatrészek'), places.shop],
    ['atv', 'ATV, Quad', places.shop],
  ] as const
  return (
    <ul className="directory">
      {lines.map(([k, label, p]) => (
        <li key={k}><strong>{label}</strong><Tel to={k} /><span>{p.street[lang]}</span></li>
      ))}
    </ul>
  )
}

export const Places = ({ lang }: { lang: Lang }) => {
  const x = pick(lang)
  return (
    <div className="places">
      <section>
        <h3>{x('Service și ITP', 'Szerviz és műszaki vizsga')}</h3>
        <p>{places.service.street[lang]}, {city[lang]}</p>
        <p><Mail to={mails.service} /></p>
        <Hours lang={lang} />
        <p><Out to={places.service.map} lang={lang}>{x('Service-⁠ul pe hartă', 'A szerviz a térképen')}</Out></p>
      </section>
      <section>
        <h3>{x('Magazin: piese, accesorii, ATV', 'Üzlet: alkatrész, tartozék, ATV')}</h3>
        <p>{places.shop.street[lang]}, {city[lang]}</p>
        <p><Mail to={mails.shop} /></p>
        <p>{x('Programul magazinului nu este publicat. Sunați înainte de vizită.', 'Az üzlet nyitvatartása nincs közzétéve. Kérjük, telefonáljon, mielőtt jönne.')}</p>
        <p><Out to={places.shop.map} lang={lang}>{x('Magazinul pe hartă', 'Az üzlet a térképen')}</Out></p>
      </section>
    </div>
  )
}

export function Home({ lang }: { lang: Lang }) {
  const x = pick(lang)
  return (
    <>
      <div className="hero">
        <img src="https://autosport-service.ro/kepek/2.jpg" width={1600} height={597} alt={x('Clădirea galbenă a service-⁠ului Autosport, cu firma Auto Check Center', 'Az Autosport szerviz sárga épülete az Auto Check Center felirattal')} fetchPriority="high" />
        <div className="wrap hero-text">
          <h1>{x('Service, piese și ATV-⁠uri în Miercurea-⁠Ciuc', 'Szerviz, alkatrész és ATV Csíkszeredában')}</h1>
          <div className="hero-call">
            <p><span>{x('Service', 'Szerviz')}</span><Tel to="service" className="big" /></p>
            <p><Status lang={lang} /></p>
          </div>
        </div>
      </div>

      <section className="wrap section">
        <h2>{x('La cine sunați', 'Kit hívjon')}</h2>
        <Directory lang={lang} />
      </section>

      <section className="band">
        <div className="wrap section split">
          <div>
            <h2>{x('Service auto din 1991', 'Autószerviz 1991 óta')}</h2>
            <p>{x('Un service individual, partener Auto Check Center, pentru toate tipurile de mașini.', 'Független szerviz, Auto Check Center partner, minden járműtípushoz.')}</p>
            <img className="acc-logo" src="https://autosport-service.ro/kepek/acc1.jpg" width={719} height={524} alt="Auto Check Center Partner" loading="lazy" />
          </div>
          <ServiceList lang={lang} />
        </div>
      </section>

      <section className="wrap section">
        <h2>{x('ATV, UTV și motociclete', 'ATV, UTV és motorkerékpár')}</h2>
        <Kinds lang={lang} level={3} />
        <p className="after"><a href={href('credit', lang)}>{x('Se pot cumpăra și în rate', 'Részletre is megvásárolhatók')}</a></p>
      </section>

      <section className="wrap section two">
        <div>
          <h2><a href={href('parts', lang)}>{NAMES.parts[lang]}</a></h2>
          <p>{x('Piese din import pentru toate mărcile, piese Dacia, uleiuri Kross și baterii Rombat.', 'Import alkatrészek minden autótípushoz, Dacia alkatrészek, Kross olajak és Rombat akkumulátorok.')}</p>
        </div>
        <div>
          <h2><a href={href('accessories', lang)}>{NAMES.accessories[lang]}</a></h2>
          <p>{x('Huse, covorașe, scule, accesorii de iarnă și de vară, tuning audio, interior și exterior.', 'Üléshuzatok, szőnyegek, szerszámok, téli és nyári kiegészítők, audió-, belső és külső tuning.')}</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap section">
          <h2>{x('Două adrese în oraș', 'Két cím a városban')}</h2>
          <Places lang={lang} />
        </div>
      </section>
    </>
  )
}
