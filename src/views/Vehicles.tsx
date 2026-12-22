import { fullName, byCategory, type Category, type Price, type Vehicle } from '@content/vehicles'
import { Head, Gap, Out, Tel } from '@/components/Bits'
import { longDate } from '@/site/dates'
import { NAMES } from '@/site/names'
import { href, pick, READ, type Lang } from '@/site/routes'

const READ_ON = '2026. december 22-én'
const NB = '\u00a0'
export const euro = (lang: Lang, n: number) =>
  `${String(n).replace(/\B(?=(\d{3})+$)/g, lang === 'ro' ? '.' : NB)}${NB}€`
const dec = (s: string) => s.replace('.', ',')
export const vat = (lang: Lang, v: Price['vat']) => pick(lang)(v === 'inc' ? `cu${NB}TVA` : `fără${NB}TVA`, v === 'inc' ? 'ÁFÁ-val' : `ÁFA${NB}nélkül`)

const power = (lang: Lang, p: string[]) => `${dec(p[0]!)}${NB}${p[1] === 'kw' ? 'kW' : pick(lang)('CP', 'LE')}`
const cc = (lang: Lang, v: string) => `${dec(v)}${NB}${pick(lang)('cmc', 'cm³')}`
const seats = (lang: Lang, s: string) =>
  s === '6/4' ? pick(lang)('6 pe sol, 4 pe apă', '6 szárazföldön, 4 vízen') : s

export function Picture({ v, eager }: { v: Vehicle; eager?: boolean }) {
  if (!v.photo) return null
  return <img src={v.photo.src} width={v.photo.w} height={v.photo.h} alt={fullName(v)} loading={eager ? 'eager' : 'lazy'} decoding="async" data-fill={v.photo.w / v.photo.h > 1.7 || undefined} />
}

export function PriceNote({ lang }: { lang: Lang }) {
  return (
    <p className="note">
      {pick(lang)(
        <>Prețurile, modelele și anii sunt cei afișați pe site-⁠ul oficial la {READ.ro}. Întrebați la <Tel to="atv" /> ce este pe stoc și care este prețul de azi.</>,
        <>Az árak, modellek és évjáratok a hivatalos oldalon {READ_ON} közzétett adatok. A készletről és a mai árról érdeklődjön a <Tel to="atv" /> számon.</>,
      )}
    </p>
  )
}

export function Card({ v, lang, level = 3 }: { v: Vehicle; lang: Lang; level?: 2 | 3 }) {
  const x = pick(lang)
  const H = `h${level}` as 'h2' | 'h3'
  const p = v.prices[0]!
  const s = v.specs
  const facts = [s.cc && cc(lang, s.cc), s.fuel === 'electric' && x('electric', 'elektromos'), s.power && power(lang, s.power), s.seats && x(`${seats(lang, s.seats)} ${s.seats === '1' ? 'loc' : 'locuri'}`, `${seats(lang, s.seats)} személy`)].filter(Boolean)
  return (
    <li className="card">
      <a href={href(v.cat, lang, v.slug)}>
        <span className="card-photo">
          {v.photo ? <Picture v={v} /> : <span className="no-photo">{x('Fără fotografie pe site-⁠ul oficial', 'A hivatalos oldalon nincs fotó')}</span>}
        </span>
        <span className="card-text">
          <H>{fullName(v)}</H>
          <span className="card-facts">{[v.year, p.v && !v.prices.some((q) => q.v === 'Black Metallic') ? p.v : null, ...(s.seats === '6/4' ? facts.slice(0, -1) : facts)].filter(Boolean).join(' · ')}</span>
          {v.promo ? (
            <span className="price"><strong>{euro(lang, p.amount)}</strong> {x('sau', 'vagy')} <strong>{euro(lang, v.promo.amount)}</strong> <small>{vat(lang, p.vat)}. {x('A doua sumă era o ofertă din 2025: întrebați prețul de azi.', 'A második egy 2025-ös akciós ár volt: a mai árról érdeklődjön.')}</small></span>
          ) : (
            <span className="price">{v.prices.length > 1 && x('de la ', '')}<strong>{euro(lang, Math.min(...v.prices.map((q) => q.amount)))}</strong>{v.prices.length > 1 && x('', '-tól')} <small>{vat(lang, p.vat)}</small></span>
          )}
        </span>
      </a>
    </li>
  )
}

const INTRO: Record<Category, { ro: string; hu: string }> = {
  atv: { ro: 'Segway, Linhai, TGB și Polaris. Modelele din 2025 sunt primele.', hu: 'Segway, Linhai, TGB és Polaris. Elöl a 2025-ös modellek.' },
  utv: { ro: 'Vehicule utilitare și sportive de la Linhai și Polaris, cu două, trei sau patru locuri.', hu: 'Munkára és sportra szánt járművek a Linhaitól és a Polaristól, két, három vagy négy üléssel.' },
  xtv: { ro: 'Vehicule amfibii Argo cu tracțiune 8x8, care merg pe sol și pe apă.', hu: 'Argo kétéltű járművek 8x8 hajtással, szárazföldre és vízre.' },
  moto: { ro: 'Motociclete Indian și Royal Enfield.', hu: 'Indian és Royal Enfield motorkerékpárok.' },
}

export function List({ lang, cat }: { lang: Lang; cat: Category }) {
  const all = byCategory(cat)
  const brands = [...new Set(all.map((v) => v.brand))]
  const id = (b: string) => b.toLowerCase().replace(/ /g, '-')
  return (
    <>
      <Head lang={lang} trail={['offroad']} title={NAMES[cat][lang]}>
        <p className="lead">{INTRO[cat][lang]}</p>
        {brands.length > 1 && (
          <ul className="jump">{brands.map((b) => <li key={b}><a href={`#${id(b)}`}>{b}</a></li>)}</ul>
        )}
      </Head>
      <div className="wrap section">
        <PriceNote lang={lang} />
        {brands.map((b) => (
          <section key={b} id={id(b)} className="brand-block">
            <h2>{b}</h2>
            <ul className="cards">{all.filter((v) => v.brand === b).map((v) => <Card key={v.id} v={v} lang={lang} />)}</ul>
          </section>
        ))}
      </div>
    </>
  )
}

const PARTS: Record<string, [string, string]> = {
  doors: ['uși integrale', 'teljes ajtók'], charger: ['port de încărcare a bateriei', 'akkumulátortöltő csatlakozó'], roof: ['plafon sport', 'sporttető'],
  winch: ['troliu Polaris', 'Polaris csörlő'], audio: ['sistem audio', 'hangrendszer'],
}
const COOL: Record<string, [string, string]> = { liquid: ['lichid', 'folyadék'], oil: ['ulei', 'olaj'], air: ['aer', 'levegő'] }

/** Both prices the official model page prints, with the offer's dates. It is not ours to say which one applies. */
function Offer({ lang, v }: { lang: Lang; v: Vehicle }) {
  const x = pick(lang)
  const p = v.prices[0]!
  const o = v.promo!
  const dates = `${longDate(lang, o.from)} – ${longDate(lang, o.to)}`
  return (
    <>
      <dl className="prices">
        <div><dt>{x('Tăiat pe pagina oficială', 'A hivatalos oldalon áthúzva')}</dt><dd><strong>{euro(lang, p.amount)}</strong> {vat(lang, p.vat)}</dd></div>
        <div><dt>{x(`Preț promoțional, ${dates}`, `Akciós ár, ${dates}`)}</dt><dd><strong>{euro(lang, o.amount)}</strong> {vat(lang, p.vat)}</dd></div>
      </dl>
      <p>
        {x(
          `Pagina oficială a modelului afișează încă ambele prețuri, cu oferta valabilă în perioada de mai sus, în limita stocului. În titlul ei scrie ${euro('ro', o.amount)} ${vat('ro', o.head)}. Cereți prețul de azi la `,
          `A modell hivatalos román oldalán ma is mindkét ár szerepel; az akció a fenti időszakra és a készlet erejéig szólt. Az oldal címsorában ${euro('hu', o.amount)} (${vat('hu', o.head)}) áll. A mai árról érdeklődjön: `,
        )}
        <Tel to="atv" />.
      </p>
    </>
  )
}

export function Detail({ lang, v }: { lang: Lang; v: Vehicle }) {
  const x = pick(lang)
  const s = v.specs
  const rows: [string, string | undefined][] = [
    [x('Capacitate cilindrică', 'Lökettérfogat'), s.cc && cc(lang, s.cc)],
    [x('Motor', 'Motor'), s.fuel === 'electric' ? x('electric', 'elektromos') : s.cylinders ? `${s.cylinders} ${x(s.cylinders > 1 ? 'cilindri' : 'cilindru', 'henger')}${s.fuel ? ', diesel' : ''}` : undefined],
    [x('Putere', 'Teljesítmény'), s.power && power(lang, s.power)],
    [x('Răcire', 'Hűtés'), v.cooling.length ? v.cooling.map((c) => COOL[c]![lang === 'ro' ? 0 : 1]).join(' + ') : undefined],
    [x('Tracțiune', 'Hajtás'), s.drive],
    [x('Locuri', 'Személyek'), s.seats && seats(lang, s.seats)],
    [x('Lungime × lățime × înălțime', 'Hossz × szélesség × magasság'), s.size],
    [x('Ampatament', 'Tengelytáv'), s.wheelbase && dec(s.wheelbase)],
    [x('Gardă la sol', 'Hasmagasság'), s.clearance && dec(s.clearance)],
    [x('Înălțimea șeii', 'Ülésmagasság'), s.seatHeight],
    [x('Greutate', 'Tömeg'), s.weight],
    [x('Rezervor', 'Üzemanyagtartály'), s.tank && dec(s.tank)],
    [x('Sarcină utilă', 'Terhelhetőség'), s.load],
    [x('Capacitate de remorcare', 'Vontatható tömeg'), s.tow],
    [x('Anvelope față / spate', 'Gumik elöl / hátul'), s.tyres],
  ]
  const known = rows.filter((r): r is [string, string] => !!r[1])
  return (
    <>
      <Head lang={lang} trail={['offroad', v.cat]} title={fullName(v)}>
        {v.year && <p className="lead">{x(`Model ${v.year}`, `${v.year}-${v.year === 2023 ? 'as' : v.year === 2022 ? 'es' : 'ös'} modell`)}</p>}
      </Head>
      <div className="wrap section vehicle">
        <div className="vehicle-photo">
          {v.photo ? <Picture v={v} eager /> : <Gap lang={lang}>{x('fotografia modelului. Pe site-⁠ul oficial nu există.', 'a modell fotója. A hivatalos oldalon nincs.')}</Gap>}
        </div>
        <div className="vehicle-buy">
          <h2>{x('Preț', 'Ár')}</h2>
          {v.promo ? <Offer lang={lang} v={v} /> : <dl className="prices">
            {v.prices.map((p) => (
              <div key={p.v}><dt>{/^(T3b|T1b|L7e|Euro 5)$/.test(p.v) ? x(`Omologare ${p.v}`, `${p.v} homologáció`) : p.v || x('Preț afișat', 'Közzétett ár')}</dt><dd><strong>{euro(lang, p.amount)}</strong> {vat(lang, p.vat)}</dd></div>
            ))}
          </dl>}
          {v.was && <p>{x(`Redus de la ${euro(lang, v.was)} cu TVA.`, `${euro(lang, v.was)} (ÁFÁ-val) helyett.`)}</p>}
          <ul className="ticks">
            {v.warranty && <li>{x('Garanție 2 ani, fără limită de kilometri', '2 év garancia, kilométer-korlátozás nélkül')}</li>}
            {v.included && <li>{x('Incluse: ', 'Az ár tartalmazza: ')}{v.included.map((i) => PARTS[i]![lang === 'ro' ? 0 : 1]).join(', ')}</li>}
            {v.rates && <li><a href={href('credit', lang)}>{x('Se poate cumpăra în rate', 'Részletre is megvásárolható')}</a>{v.monthly && x(`, de la ${euro(lang, v.monthly)} pe lună`, `, havi ${euro(lang, v.monthly)}-tól`)}</li>}
          </ul>
          <p className="call">
            {x('Cereți o ofertă', 'Kérjen ajánlatot')}<Tel to={v.brand === 'Indian' ? 'indian' : 'atv'} className="big" />
          </p>
          <p className="small">{x(`${v.promo ? 'Prețuri afișate' : 'Preț afișat'} pe site-⁠ul oficial la ${READ.ro}. Întrebați ce este pe stoc.`, `A hivatalos oldalon ${READ_ON} látható ár. A készletről érdeklődjön.`)}</p>
        </div>
        <div className="vehicle-specs">
          <h2>{x('Date tehnice', 'Műszaki adatok')}</h2>
          {known.length ? (
            <dl className="specs">{known.map(([k, val]) => <div key={k}><dt>{k}</dt><dd>{val.split(' / ').map((l, i) => <span key={i}>{i > 0 && <br />}{l}</span>)}</dd></div>)}</dl>
          ) : (
            <Gap lang={lang}>{x('datele tehnice. Pagina oficială a modelului nu le conține.', 'a műszaki adatok. A modell hivatalos oldalán nem szerepelnek.')}</Gap>
          )}
          <p><Out to={v.source} lang={lang}>{x('Descrierea completă pe site-⁠ul oficial', 'Teljes leírás a hivatalos oldalon (románul)')}</Out></p>
        </div>
      </div>
    </>
  )
}
