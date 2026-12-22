import { Copy } from '@/site/components/Copy'
import { Ext, Go, Pic } from '@/site/components/ui'
import { news, photo } from '@/site/content'
import { ADDRESS, CIF, DIRECTIONS, EMAIL, IBAN, PHONE } from '@/site/facts'
import { formatDate } from '@/site/lib/dates'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/',
  null,
  'Fundația „Speranța” din Târgu Neamț sprijină persoanele cu dizabilități prin centrul de zi, atelierele proprii și proiecte în comunitate.',
)

const WORK = [
  { photo: 6, title: 'Centrul de zi', text: 'Consiliere, terapie ocupațională și sprijin la angajare pentru adulți cu dizabilități.', href: '/servicii-sociale' },
  { photo: 11, title: 'Produse și servicii', text: 'Tipar, serigrafie, gravură și confecții textile, la comandă. Veniturile susțin fundația.', href: '/produse-si-servicii' },
  { photo: 8, title: 'Proiecte', text: 'Educație pentru mediu, economie socială, cultură și sprijin pentru cei care se întorc acasă.', href: '/proiecte' },
]
const MADE = [
  { photo: 14, title: 'Perne decorative' },
  { photo: 18, title: 'Mape textile' },
  { photo: 17, title: 'Trăistuțe' },
  { photo: 19, title: 'Fețe de masă' },
]

export default async function Home() {
  const hero = await photo(1)
  const work = await Promise.all(WORK.map(async (w) => ({ ...w, pic: await photo(w.photo) })))
  const made = await Promise.all(MADE.map(async (m) => ({ ...m, pic: await photo(m.photo) })))
  const latest = (await news()).slice(0, 3)
  return (
    <>
      <section className="hero">
        <Pic className="hero-pic" eager photo={hero} sizes="(min-width: 900px) 62vw, 100vw" />
        <div className="hero-text">
          <h1>O comunitate implicată, responsabilă și incluzivă</h1>
          <p>Lucrăm din 1995 alături de comunitatea din Târgu Neamț. Din 2005 sprijinim persoanele cu dizabilități prin servicii sociale.</p>
          <p className="actions">
            <a className="btn btn-orange" href="/sustine">
              Susține fundația
            </a>
            <a className="btn btn-ghost" href="/cine-suntem">
              Cine suntem
            </a>
          </p>
        </div>
      </section>

      <section className="wrap band">
        <h2>Ce facem</h2>
        <ul className="cards three">
          {work.map((w) => (
            <li className="card" key={w.href}>
              <Pic photo={w.pic} sizes="(min-width: 900px) 24rem, 100vw" />
              <h3>
                <a href={w.href}>{w.title}</a>
              </h3>
              <p>{w.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="tint">
        <div className="wrap band">
          <h2>Din atelierul fundației</h2>
          <p className="lead">Cumpărând aceste produse, contribui la integrarea în muncă a persoanelor cu dizabilități.</p>
          <ul className="cards four">
            {made.map((m) => (
              <li className="card" key={m.title}>
                <Pic photo={m.pic} sizes="(min-width: 900px) 18rem, 50vw" />
                <h3>{m.title}</h3>
              </li>
            ))}
          </ul>
          <p className="actions">
            <a className="btn" href="/produse-si-servicii">
              Vezi ce realizăm
            </a>
            <a className="btn btn-line" href="/produse-si-servicii#cataloage">
              Cataloage de produse
            </a>
          </p>
        </div>
      </section>

      <section className="give">
        <img alt="" className="give-heart" height={547} src="/inima.svg" width={610} />
        <div className="wrap band">
          <h2>Direcționează 3,5% din impozitul pe venit</h2>
          <p className="lead">Dacă ești salariat, persoană fizică autorizată sau ai o întreprindere individuală, poți ajuta fundația cu o parte din impozitul datorat deja statului.</p>
          <dl className="bank">
            <div>
              <dt>Cod fiscal</dt>
              <dd>
                {CIF} <Copy value={CIF} what="codul fiscal" />
              </dd>
            </div>
            <div>
              <dt>Cont, Banca Transilvania</dt>
              <dd>
                {IBAN} <Copy value={IBAN.replaceAll(' ', '')} what="contul bancar" />
              </dd>
            </div>
          </dl>
          <p className="actions">
            <a className="btn btn-orange" href="/sustine">
              Cum poți ajuta
            </a>
          </p>
        </div>
      </section>

      <section className="wrap band split top">
        <div>
          <h2>Știri & Anunțuri</h2>
          <ul className="news">
            {latest.map((n) => (
              <li key={n.slug}>
                <time dateTime={n.date}>{formatDate(n.date)}</time>
                <h3>
                  <Go href={n.href}>{n.title}</Go>
                </h3>
              </li>
            ))}
          </ul>
          <p className="more">
            <a href="/stiri">Toate știrile</a>
          </p>
        </div>
        <div>
          <h2>Ne găsești aici</h2>
          <p>{ADDRESS}</p>
          <p>
            Telefon: <a href={PHONE.href}>{PHONE.label}</a>
            <br />
            E-mail: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <p>
            <Ext href={DIRECTIONS}>Vezi pe hartă</Ext>
          </p>
          <p className="more">
            <a href="/contact">Pagina de contact</a>
          </p>
        </div>
      </section>
    </>
  )
}
