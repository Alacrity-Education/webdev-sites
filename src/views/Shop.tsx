import { city, atvMail, mails, places } from '@content/contact'
import { accessories, atvTyres, batteries, gear, oils, terra } from '@content/shop'
import { byCategory, vehicles, type Category } from '@content/vehicles'
import { Gap, Head, Mail, Out, Tel } from '@/components/Bits'
import { NAMES } from '@/site/names'
import { href, pick, SHOP, type Lang } from '@/site/routes'

import { Card, euro, Picture } from './Vehicles'

const ShopBox = ({ lang, atv }: { lang: Lang; atv?: boolean }) => {
  const x = pick(lang)
  return (
    <aside className="call-box">
      <h2>{x('Sunați la magazin', 'Hívja az üzletet')}</h2>
      <dl className="lines">
        {atv ? (
          <div><dt>ATV, Quad</dt><dd><Tel to="atv" className="big" /></dd></div>
        ) : (
          <>
            <div><dt>{x('Piese import', 'Import alkatrészek')}</dt><dd><Tel to="import" className="big" /></dd></div>
            <div><dt>{x('Piese Dacia', 'Dacia alkatrészek')}</dt><dd><Tel to="dacia" className="big" /></dd></div>
          </>
        )}
      </dl>
      <p><Mail to={atv ? atvMail[lang] : mails.shop} /></p>
      <p>{places.shop.street[lang]}, {city[lang]}<br /><Out to={places.shop.map} lang={lang}>{x('Vezi pe hartă', 'Térképen')}</Out></p>
      <p className="small">{x('Magazinul este la altă adresă decât service-⁠ul.', 'Az üzlet más címen van, mint a szerviz.')}</p>
    </aside>
  )
}

export function Parts({ lang }: { lang: Lang }) {
  const x = pick(lang)
  return (
    <>
      <Head lang={lang} title={NAMES.parts[lang]}>
        <p className="lead">{x('Pentru autoturisme, camioane și mașini agricole.', 'Személyautókhoz, teherautókhoz és mezőgazdasági gépekhez.')}</p>
      </Head>
      <div className="wrap section with-aside">
        <div className="prose wide">
          <section id="import">
            <h2>{x('Piese import', 'Import alkatrészek')}</h2>
            <p>{x('Piese din import pentru toate mărcile. Sunați la ', 'Import alkatrészek minden autótípushoz. Hívja a ')}<Tel to="import" />{x(' sau scrieți la ', ' számot, vagy írjon ide: ')}<Mail to={mails.parts} />.</p>
          </section>
          <section id="dacia">
            <h2>{x('Piese Dacia', 'Dacia alkatrészek')}</h2>
            <p>{x('Piese Dacia pentru orice model, la ', 'Dacia alkatrészek minden modellhez, telefon: ')}<Tel to="dacia" />{x(' sau ', ', e-mail: ')}<Mail to={mails.parts} />.</p>
          </section>
          <section id="kross">
            <h2>{x('Uleiuri Kross', 'Kross olajak')}</h2>
            <dl className="stock">{oils.map((o) => <div key={o.group.ro}><dt>{o.group[lang]}</dt><dd>{o.list.join(', ')}</dd></div>)}</dl>
            <p><Out lang={lang} to={SHOP + x('ro/Piese-de-schimb/0/Uleiuri-Kross-5', 'hu/Cserealkatreszek/0/Kross-Olajak-5')}>{x('Descrierea fiecărui ulei pe site-⁠ul oficial', 'Az olajok leírása a hivatalos oldalon')}</Out></p>
          </section>
          <section id="rombat">
            <h2>{x('Baterii Rombat', 'Rombat akkumulátorok')}</h2>
            <p>{x('Baterii de 12 V. Capacitățile din ofertă, în Ah:', '12 voltos akkumulátorok. Elérhető kapacitások, Ah-ban:')}</p>
            <dl className="stock">{batteries.map((b) => <div key={b.name}><dt>{b.name}</dt><dd>{b.ah}</dd></div>)}</dl>
            <h3>{x('Prețuri publicate pentru gama Terra', 'A Terra sorozat közzétett árai')}</h3>
            <table>
              <thead><tr><th>{x('Baterie', 'Akkumulátor')}</th><th className="num">{x('Preț cu TVA', 'Ár ÁFÁ-val')}</th></tr></thead>
              <tbody>{terra.map((b) => <tr key={b.name + b.ah}><td>{b.name} 12 V, {b.ah} Ah</td><td className="num">{b.lei[lang]} {x('lei', 'lej')}</td></tr>)}</tbody>
            </table>
            <p className="small">{x('Prețuri afișate pe site-⁠ul oficial la 22 decembrie 2026, fără data stabilirii lor. Confirmați-⁠le la telefon.', 'A hivatalos oldalon 2026. december 22-én látható árak, keltezés nélkül. Kérjük, telefonon erősíttesse meg.')}</p>
            <p><Out lang={lang} to={SHOP + x('ro/Piese-de-schimb/0/Baterii-Rombat-6', 'hu/Cserealkatreszek/0/Rombat-akk--6')}>{x('Fișele bateriilor pe site-⁠ul oficial', 'Az akkumulátorok adatlapjai a hivatalos oldalon')}</Out></p>
          </section>
          <Gap lang={lang}>{x('programul magazinului. Site-⁠ul oficial publică doar programul service-⁠ului.', 'az üzlet nyitvatartása. A hivatalos oldal csak a szervizét közli.')}</Gap>
        </div>
        <ShopBox lang={lang} />
      </div>
    </>
  )
}

export function Accessories({ lang }: { lang: Lang }) {
  const x = pick(lang)
  return (
    <>
      <Head lang={lang} title={NAMES.accessories[lang]}>
        <p className="lead">{x('Accesorii auto și tuning, pe categorii.', 'Autós kiegészítők és tuning, kategóriánként.')}</p>
      </Head>
      <div className="wrap section with-aside">
        <div>
          <p className="note">{x('Fiecare categorie se deschide pe site-⁠ul oficial, unde sunt produsele cu fotografii. Prețurile nu sunt publicate: întrebați la magazin.', 'A kategóriák a hivatalos oldalon nyílnak meg, ott láthatók a termékek fotókkal. Árak nincsenek közzétéve: érdeklődjön az üzletben.')}</p>
          {accessories.map((g) => (
            <section key={g.id} id={g.id} className="cat-block">
              <h2>{g.name[lang]}</h2>
              <ul className="links">{g.items.map((i) => <li key={i.path.ro}><Out lang={lang} to={SHOP + i.path[lang]}>{i.name[lang]}</Out></li>)}</ul>
            </section>
          ))}
          <p>{x('Căutați accesorii pentru ATV?', 'ATV-⁠hez keres tartozékot?')} <a href={href('gear', lang)}>{NAMES.gear[lang]}</a></p>
        </div>
        <ShopBox lang={lang} />
      </div>
    </>
  )
}

export function Gear({ lang }: { lang: Lang }) {
  const x = pick(lang)
  return (
    <>
      <Head lang={lang} trail={['offroad']} title={NAMES.gear[lang]}>
        <p className="lead">{x('Anvelope, căști, trolii, protecții și alte accesorii pentru ATV.', 'Gumik, bukósisakok, csörlők, védők és más ATV-⁠tartozékok.')}</p>
      </Head>
      <div className="wrap section with-aside">
        <div>
          <h2>{x('Categorii', 'Kategóriák')}</h2>
          <p className="note">{x('Categoriile se deschid pe site-⁠ul oficial, cu produsele și fotografiile lor.', 'A kategóriák a hivatalos oldalon nyílnak meg, termékekkel és fotókkal.')}</p>
          <ul className="links">{gear.map((i) => <li key={i.path.ro}><Out lang={lang} to={SHOP + i.path[lang]}>{i.name[lang]}</Out></li>)}</ul>
          <h2>{x('Anvelope SUN-F', 'SUN-F gumik')}</h2>
          <table>
            <thead><tr><th>{x('Model', 'Modell')}</th><th className="num">{x('Preț cu TVA', 'Ár ÁFÁ-val')}</th></tr></thead>
            <tbody>{atvTyres.map((t) => <tr key={t.name}><td>{t.name}</td><td className="num">{euro(lang, t.eur)}</td></tr>)}</tbody>
          </table>
          <p className="small">{x('Primele șase modele din lista oficială, cu prețurile afișate la 22 decembrie 2026.', 'A hivatalos lista első hat modellje, a 2026. december 22-én látható árakkal.')}</p>
          <Gap lang={lang}>{x('echipamentul pentru pilot. Categoria există pe site-⁠ul oficial, dar este goală.', 'a ruházat. A kategória létezik a hivatalos oldalon, de üres.')}</Gap>
        </div>
        <ShopBox lang={lang} atv />
      </div>
    </>
  )
}

const FACE: Record<Category, number> = { atv: 718, utv: 676, moto: 711, xtv: 724 }
const WHAT: Record<Category, { ro: string; hu: string }> = {
  atv: { ro: 'Segway, Linhai, TGB, Polaris', hu: 'Segway, Linhai, TGB, Polaris' },
  utv: { ro: 'Linhai, Polaris', hu: 'Linhai, Polaris' },
  moto: { ro: 'Indian, Royal Enfield', hu: 'Indian, Royal Enfield' },
  xtv: { ro: 'Argo 8x8, amfibii', hu: 'Argo 8x8, kétéltű' },
}
export const Kinds = ({ lang, level = 2 }: { lang: Lang; level?: 2 | 3 }) => {
  const H = `h${level}` as 'h2' | 'h3'
  return (
    <ul className="cards kinds">
      {(Object.keys(FACE) as Category[]).map((c) => (
        <li key={c} className="card">
          <a href={href(c, lang)}>
            <span className="card-photo"><Picture v={byCategory(c).find((v) => v.id === FACE[c])!} /></span>
            <span className="card-text"><H>{NAMES[c][lang]}</H><span className="card-facts">{WHAT[c][lang]}</span></span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function Offroad({ lang }: { lang: Lang }) {
  const x = pick(lang)
  const latest = [630, 717, 713, 712].map((id) => vehicles.find((v) => v.id === id)!)
  return (
    <>
      <Head lang={lang} title={NAMES.offroad[lang]}>
        <p className="lead">{x('Nu contează terenul sau stilul: la noi găsiți categoria dorită.', 'Nem számít a terep vagy a stílus: nálunk mindenki megtalálja a kívánt járművet.')}</p>
      </Head>
      <div className="wrap section">
        <Kinds lang={lang} />
        <div className="offroad-call">
          <img src="/brand/4x4.svg" width={1940} height={1130} alt="" loading="lazy" />
          <p>{x('Întrebări despre un model, stoc sau ofertă', 'Kérdése van egy modellről, készletről, ajánlatról?')}<Tel to="atv" className="big" /></p>
        </div>
        <h2>{x('Câteva modele din 2025', 'Néhány 2025-ös modell')}</h2>
        <ul className="cards">{latest.map((v) => <Card key={v.id} v={v} lang={lang} />)}</ul>
        <p className="after"><a href={href('atv', lang)}>{x('Toate ATV-⁠urile', 'Minden ATV')}</a></p>
        <h2>{x('Tot aici', 'Itt található még')}</h2>
        <ul className="rows">
          <li><a href={href('gear', lang)}><strong>{NAMES.gear[lang]}</strong><span>{x('Anvelope, căști, trolii, protecții, jante', 'Gumik, bukósisakok, csörlők, védők, felnik')}</span></a></li>
          <li><a href={href('credit', lang)}><strong>{NAMES.credit[lang]}</strong><span>{x('TBI Pay și BT Direct', 'TBI Pay és BT Direct')}</span></a></li>
        </ul>
        <Gap lang={lang}>{x('snowmobilele. Categoria există pe site-⁠ul oficial, dar este goală.', 'a hószánok. A kategória létezik a hivatalos oldalon, de üres.')}</Gap>
      </div>
    </>
  )
}

export function Credit({ lang }: { lang: Lang }) {
  const x = pick(lang)
  const withRates = vehicles.filter((v) => v.monthly)
  const rows = x(
    [['Perioada de creditare', '6–60 de luni'], ['Preț în exemplu', '15.000 lei'], ['Număr de rate', '60, lunare'], ['Rata lunară', '340,17 lei'], ['Dobândă anuală fixă', '12%'], ['DAE', '13,3%'], ['Comision de emitere a cardului', '30 lei'], ['Comision lunar de administrare', '6,5 lei'], ['Total de plată', '20.440 lei']],
    [['Futamidő', '6–60 hónap'], ['Vételár a példában', '15 000 lej'], ['Részletek száma', '60 havi részlet'], ['Havi részlet', '340,17 lej'], ['Rögzített éves kamat', '12%'], ['THM (DAE)', '13,3%'], ['Kártyakibocsátási díj', '30 lej'], ['Havi kezelési díj', '6,5 lej'], ['Teljes visszafizetendő összeg', '20 440 lej']],
  )
  return (
    <>
      <Head lang={lang} trail={['offroad']} title={NAMES.credit[lang]}>
        <p className="lead">{x('Autosport vinde vehicule și în rate, prin finanțatori.', 'Az Autosportnál a járművek részletre is megvásárolhatók, finanszírozó cégeken keresztül.')}</p>
      </Head>
      <div className="wrap section with-aside">
        <div className="prose wide">
          <h2>BT Direct</h2>
          <p>{x('Exemplul reprezentativ publicat pe paginile a două modele Linhai:', 'Két Linhai modell oldalán közzétett reprezentatív példa:')}</p>
          <dl className="specs">{rows.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
          <p>{x('Ratele publicate pentru aceste modele:', 'A modellekhez közzétett havi részletek:')}</p>
          <ul>{withRates.map((v) => <li key={v.id}><a href={href(v.cat, lang, v.slug)}>{v.brand} {v.name}</a>: {x(`de la ${euro(lang, v.monthly!)} pe lună`, `havi ${euro(lang, v.monthly!)}-tól`)}</li>)}</ul>
          <p className="small">{x('Condiții afișate pe site-⁠ul oficial la 22 decembrie 2026, fără dată. Dobânda și comisioanele se pot schimba: cereți oferta actuală înainte să semnați.', 'A hivatalos oldalon 2026. december 22-én látható, keltezetlen feltételek. A kamat és a díjak változhatnak: aláírás előtt kérjen friss ajánlatot.')}</p>
          <h2>TBI Pay</h2>
          <p>{x('Site-⁠ul oficial anunță și plata în rate prin TBI Pay.', 'A hivatalos oldal a TBI Pay részletfizetést is hirdeti.')}</p>
          <Gap lang={lang}>{x('condițiile TBI Pay: dobândă, perioadă, acte necesare. Nu sunt publicate pe site-⁠ul oficial.', 'a TBI Pay feltételei: kamat, futamidő, szükséges iratok. A hivatalos oldalon nem szerepelnek.')}</Gap>
          <h2>{x('Ce modele se pot cumpăra în rate', 'Mely modellek vásárolhatók meg részletre')}</h2>
          <p>{x('Pe site-⁠ul oficial, plata în rate este menționată la cele două modele Linhai de mai sus și la majoritatea modelelor Polaris. Pentru celelalte, întrebați la telefon.', 'A hivatalos oldal a fenti két Linhai modellnél és a legtöbb Polaris modellnél említi a részletfizetést. A többiről telefonon érdeklődjön.')}</p>
        </div>
        <ShopBox lang={lang} atv />
      </div>
    </>
  )
}
