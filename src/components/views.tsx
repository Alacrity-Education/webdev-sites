import type { ReactNode } from 'react'

import * as C from '@content/company'
import { drawnVehicle, fleet, type Group, type Vehicle } from '@content/fleet'
import { acts, docUrl, forms } from '@content/law'
import { groupPhotos, photos } from '@content/photos'
import { T } from '@content/text'
import { metres, num, path, type Lang, type Page } from '@/lib/i18n'

import { CallButton, Facts, Gap, Head, Mail, Out, Picture, Tel } from './Bits'
import { Truck } from './Truck'

type P = { lang: Lang }
const DASH = '–'

/** "9.300–11.990 kg": the range of a figure over a group. */
const range = (lang: Lang, g: Group, key: 'kg' | 'm3') => {
  const all = g.vehicles.map((x) => x[key]).sort((a, b) => a - b)
  const [lo, hi] = [all[0], all.at(-1)!]
  return lo === hi ? num(lang, lo) : `${num(lang, lo)}${DASH}${num(lang, hi)}`
}
/** "7,20–9,70", or nothing if all vehicles of the group have the same load space. */
const lengths = (lang: Lang, g: Group) => {
  const all = g.vehicles.map((x) => x.l[0]).sort((a, b) => a - b)
  const [lo, hi] = [all[0], all.at(-1)!]
  return lo === hi ? undefined : `${metres(lang, lo)}${DASH}${metres(lang, hi)}`
}
const dims = (lang: Lang, x: Vehicle) => {
  const l = x.l.map((n) => metres(lang, n)).join(' + ')
  return `${x.l.length > 1 ? `(${l})` : l} × ${metres(lang, x.w)} × ${metres(lang, x.h)} m`
}

/** Tractor and trailer numbers; a line breaks only between them. */
const Plate = ({ plate }: { plate: string }) => (
  <span>{plate.split(' / ').map((n, i) => <span key={n}>{i > 0 && ' / '}<span className="nowrap">{n}</span></span>)}</span>
)

const Map = ({ lang }: P) => (
  <figure className="map">
    <img src="/brand/harta-lemnarilor.svg" width={1000} height={640} alt={T[lang].contact.mapAlt} loading="lazy" />
    <figcaption>{T[lang].contact.mapCredit}</figcaption>
  </figure>
)
const Address = ({ lang }: P) => <>{C.STREET}<br />{T[lang].address}</>
const Coordinator = () => <>{C.COORDINATOR.name}<br /><Tel n={C.COORDINATOR.phone} /></>

function Home({ lang }: P) {
  const t = T[lang]
  return (
    <>
      <div className="hero">
        <Picture photo={photos.volvoGreen} lang={lang} eager sizes="(max-width: 860px) 100vw, 60vw" />
        <div className="hero-text">
          <h1>{t.home.title}</h1>
          <p className="lead">{t.home.lead}</p>
          <p className="buttons"><CallButton lang={lang} /><a className="btn btn-line" href={`mailto:${C.EMAIL}`}>{t.write}</a></p>
        </div>
      </div>

      <section className="wrap section">
        <h2>{t.home.fleetTitle}</h2>
        <p className="intro">{t.home.fleetLead}</p>
        <ul className="ladder">
          {fleet.map((g) => (
            <li key={g.id}>
              <a href={`${path(lang, 'fleet')}#${g.id}`}>
                <span className="ladder-text">
                  <strong>{t.groups[g.id].name}</strong>
                  <span><b>{range(lang, g, 'kg')}</b> kg</span>
                  <span><b>{range(lang, g, 'm3')}</b> m³</span>
                </span>
                <Truck group={g} lang={lang} lengths={lengths(lang, g)} />
              </a>
            </li>
          ))}
        </ul>
        <p className="buttons"><a className="btn" href={path(lang, 'fleet')}>{t.home.fleetLink}</a></p>
      </section>

      <section className="band">
        <div className="wrap section split">
          <div>
            <h2>{t.home.orderTitle}</h2>
            <p>{t.home.orderText}</p>
            <p className="buttons"><a className="btn" href={path(lang, 'order')}>{t.home.orderLink}</a></p>
          </div>
          <Facts rows={[[t.phoneFax, <Tel key="t" />], [t.email, <Mail key="m" />], [t.order.coordinator, <Coordinator key="c" />]]} />
        </div>
      </section>

      <section className="wrap section split">
        <Picture photo={photos.manTga} lang={lang} sizes="(max-width: 860px) 100vw, 600px" />
        <div>
          <h2>{t.home.aboutTitle}</h2>
          {t.home.about.map((x) => <p key={x}>{x}</p>)}
          <p><a href={path(lang, 'intro')}>{t.home.aboutLink}</a></p>
        </div>
      </section>

      <section className="wrap section split section-line">
        <div>
          <h2>{t.home.contactTitle}</h2>
          <p><strong>{C.LEGAL}</strong><br /><Address lang={lang} /></p>
          <p><Tel /><br /><Tel n={C.PHONE2} /><br /><Mail /></p>
          <p><Out href={C.MAP} lang={lang}>{t.contact.mapLink}</Out></p>
        </div>
        <Map lang={lang} />
      </section>
    </>
  )
}

function Intro({ lang }: P) {
  const t = T[lang].intro
  return (
    <>
      <Head title={t.title} lead={t.lead} />
      <section className="wrap section split section-top">
        <dl className="points">
          {t.points.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <Picture photo={photos.manTga} lang={lang} eager sizes="(max-width: 860px) 100vw, 600px" />
      </section>
      <section className="band">
        <div className="wrap section narrow">
          <h2>{t.idTitle}</h2>
          <Facts rows={[
            [t.legal, C.LEGAL],
            [t.seat, <Address key="a" lang={lang} />],
            [t.cui, <>{C.CUI}<br /><Out href={C.VIES} lang={lang}>{t.vies}</Out></>],
            [t.euid, <span key="e" className="code">{C.EUID}</span>],
            [t.capital, t.capitalValue],
            [t.exchanges, <><Out href="https://www.timocom.com/" lang={lang}>TimoCom</Out>, ID {C.TIMOCOM}<br /><Out href="https://www.bursatransport.com/" lang={lang}>BursaTransport</Out>, ID {C.BURSA}</>],
          ]} />
        </div>
      </section>
    </>
  )
}

function Order({ lang }: P) {
  const t = T[lang]
  const o = t.order
  const body = o.data.map(([k, v]) => `${k} (${v}):`).join('\r\n\r\n')
  return (
    <>
      <Head title={o.title} lead={o.lead}>
        <p className="buttons"><CallButton lang={lang} /></p>
      </Head>
      <section className="band">
        <div className="wrap section split">
          <div>
            <h2>{o.dataTitle}</h2>
            <Facts rows={o.data.map(([k, v]) => [k, v])} />
            <p className="buttons"><a className="btn" href={`mailto:${C.EMAIL}?subject=${encodeURIComponent(o.mailSubject)}&body=${encodeURIComponent(body)}`}>{o.mailButton}</a></p>
          </div>
          <div>
            <h2>{t.contact.title}</h2>
            <Facts rows={[[t.phoneFax, <><Tel /><br /><Tel n={C.PHONE2} /></>], [t.email, <Mail key="m" />], [o.coordinator, <Coordinator key="c" />]]} />
          </div>
        </div>
      </section>
      <section className="wrap section split">
        <div>
          <h2>{o.formTitle}</h2>
          <p>{o.formText}</p>
          <p><Out href={C.ORDER_FORM} lang={lang}>{o.formLink}</Out></p>
          <p>{o.formSend} <Mail />.</p>
        </div>
        <div>
          <h2>{o.accountTitle}</h2>
          <p>{o.accountText}</p>
          <p><Out href={C.ORDER_ACCOUNT} lang={lang}>{o.accountLink}</Out></p>
          <h2 className="h2-next">{o.routesTitle}</h2>
          <Gap lang={lang}>{o.routesGap}</Gap>
        </div>
      </section>
    </>
  )
}

function Contact({ lang }: P) {
  const t = T[lang]
  const c = t.contact
  return (
    <>
      <Head title={c.title} lead={c.lead} />
      <section className="wrap section split section-top">
        <div>
          <Facts rows={[
            [t.phoneFax, <><Tel /><br /><Tel n={C.PHONE2} /></>],
            [t.email, <Mail key="m" />],
            [c.coordinator, <Coordinator key="c" />],
            [c.addressLabel, <><Address lang={lang} /><br /><Out href={C.MAP} lang={lang}>{c.mapLink}</Out></>],
          ]} />
          <h2 className="h2-next">{c.hoursTitle}</h2>
          <Gap lang={lang}>{c.hoursGap}</Gap>
        </div>
        <Map lang={lang} />
      </section>
      <section className="band">
        <div className="wrap section split">
          <div>
            <h2>{c.billingTitle}</h2>
            <Facts rows={[[t.intro.legal, C.LEGAL], [t.intro.cui, C.CUI], [t.intro.euid, <span key="e" className="code">{C.EUID}</span>], [t.intro.capital, t.intro.capitalValue]]} />
          </div>
          <div>
            <h2>{c.accountsTitle}</h2>
            <ul className="accounts">
              {C.ACCOUNTS.map((a) => (
                <li key={a.iban}>{c.banks[a.bank]}, {c.account(a.currency)}<br /><b className="iban">{a.iban}</b>{a.bank === 'bcr' && <><br />SWIFT {C.SWIFT}</>}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}

function Team({ lang }: P) {
  const t = T[lang]
  return (
    <>
      <Head title={t.team.title} lead={t.team.lead} />
      <section className="wrap section split section-top">
        <div>
          <ul className="people">
            {t.team.people.map(([name, role]) => <li key={name}><b>{name}</b><span>{role}</span></li>)}
          </ul>
          <p>{t.team.rest}</p>
        </div>
        <Facts rows={[[t.phoneFax, <><Tel /><br /><Tel n={C.PHONE2} /></>], [t.email, <Mail key="m" />], [t.contact.coordinator, <Coordinator key="c" />]]} />
      </section>
    </>
  )
}

function Fleet({ lang }: P) {
  const t = T[lang]
  const f = t.fleet
  return (
    <>
      <Head title={f.title} lead={f.lead}>
        <p className="confirm">{f.confirm} <Tel /></p>
        <nav aria-label={f.jump}><ul className="jump">{fleet.map((g) => <li key={g.id}><a href={`#${g.id}`}>{t.groups[g.id].name}</a></li>)}</ul></nav>
      </Head>
      {fleet.map((g, i) => (
        <section key={g.id} id={g.id} className={i % 2 ? '' : 'band'}>
          <div className="wrap section">
            <h2>{t.groups[g.id].plural}</h2>
            <figure className="drawn">
              <Truck group={g} lang={lang} />
              <figcaption>{drawnVehicle(g).type}, <Plate plate={drawnVehicle(g).plate} /></figcaption>
            </figure>
            <table className="fleet">
              <thead><tr><th scope="col">{f.vehicle}</th><th scope="col">{f.plate}</th><th scope="col">{f.kg}</th><th scope="col">{f.m3}</th><th scope="col">{f.dims}</th></tr></thead>
              <tbody>
                {g.vehicles.map((x) => (
                  <tr key={x.plate}>
                    <th scope="row">{x.type}</th>
                    <td data-label={f.plateShort}><Plate plate={x.plate} /></td>
                    <td data-label={f.kg}><span><b>{num(lang, x.kg)}&nbsp;kg</b></span></td>
                    <td data-label={f.m3}><b>{num(lang, x.m3)}&nbsp;m³</b></td>
                    <td data-label={f.dimsShort}>{dims(lang, x)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {groupPhotos[g.id] && (
              <ul className="shots">
                {groupPhotos[g.id]!.map((p) => (
                  <li key={p.url}><Picture photo={p} lang={lang} sizes="(max-width: 700px) 50vw, 300px" /><span>{p.name}, <span className="nowrap">{p.plate}</span></span></li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}
    </>
  )
}

const List = ({ children }: { children: ReactNode }) => <ul className="docs">{children}</ul>

function Law({ lang }: P) {
  const t = T[lang].law
  const l = lang === 'hu' ? 'hu' : 'ro'
  const group = (title: string, docs: typeof acts) => (
    <div>
      <h2>{title}</h2>
      <List>{docs.map((d) => <li key={d.file}><Out href={docUrl(d)} lang={lang}>{d[l][0]}</Out> <span className="kind">{d.type}</span><br />{d[l][1]}</li>)}</List>
    </div>
  )
  return (
    <>
      <Head title={t.title} lead={t.lead}><p className="confirm">{t.warn}</p></Head>
      <section className="wrap section split section-top">{group(t.agreements, acts)}{group(t.forms, forms)}</section>
    </>
  )
}

function Links({ lang }: P) {
  const t = T[lang].links
  return (
    <>
      <Head title={t.title} lead={t.lead} />
      <section className="wrap section narrow section-top">
        <List>{t.items.map(([name, what, href]) => <li key={href}><Out href={href} lang={lang}>{name}</Out><br />{what}</li>)}</List>
      </section>
    </>
  )
}

export const VIEWS: Record<Page, (p: P) => ReactNode> = { home: Home, intro: Intro, order: Order, contact: Contact, team: Team, fleet: Fleet, law: Law, links: Links }
