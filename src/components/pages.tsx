import { FAX, MAP, MOBILES } from '@content/company'
import { T, type Lang } from '@content/texts'
import { ROUTES } from '@/site/routes'

import { Actions, Gap, Mail, nb, Offer, PageHead, shown, Tel } from './Bits'
import { Road, SideView } from './Drawings'

type P = { l: Lang }

/** The three vehicle types of the official Services page, standing on one road. */
const Fleet = ({ l }: P) => (
  <ul className="fleet">
    {T[l].fleet.list.map((v) => (
      <li key={v.id}>
        <SideView id={v.id} />
        <div className="ground" />
        <h3>{v.name}</h3>
        <p className="figure"><strong>{v.pallets}</strong> {T[l].fleet.pallets}</p>
        <p className="figure"><strong>{nb(v.kg)}</strong> {T[l].fleet.load}</p>
      </li>
    ))}
  </ul>
)

export const Home = ({ l }: P) => {
  const t = T[l]
  return (
    <>
      <div className="hero">
        <Road vans />
        <div className="wrap hero-text">
          <h1>{t.home.h1}</h1>
          <p className="lead">{t.home.lead}</p>
          <Actions l={l} />
        </div>
      </div>

      <section className="wrap section">
        <h2>{t.fleet.title}</h2>
        <p className="intro">{t.fleet.intro}</p>
        <Fleet l={l} />
      </section>

      <section className="band">
        <div className="wrap section">
          <div className="two two-top">
            {[t.partial, t.full].map((s) => <div key={s.title}><h2>{s.title}</h2><p>{s.short}</p></div>)}
          </div>
          <p className="more"><a href={ROUTES.services[l]}>{t.home.servicesLink}</a></p>
        </div>
      </section>

      <section className="wrap section two two-top">
        <h2>{t.home.valuesTitle}</h2>
        <div>
          <p className="lead">{t.home.values}</p>
          <p className="more"><a href={ROUTES.about[l]}>{t.home.aboutLink}</a></p>
        </div>
      </section>

      <Offer l={l} />
    </>
  )
}

export const About = ({ l }: P) => {
  const { about: t } = T[l]
  return (
    <>
      <PageHead title={t.title} lead={t.lead} />
      <div className="wrap section aside-grid">
        <div className="text">
          {t.paras.map((p) => <p key={p}>{p}</p>)}
          <h2>{t.teamTitle}</h2>
          {t.team.map((p) => <p key={p}>{p}</p>)}
        </div>
        <section className="facts">
          <h2>{t.factsTitle}</h2>
          <dl>{t.facts.map(([k, v]) => <div key={k}><dt>{nb(k)}</dt><dd>{v}</dd></div>)}</dl>
        </section>
      </div>
      <Offer l={l} />
    </>
  )
}

export const Services = ({ l }: P) => {
  const t = T[l]
  return (
    <>
      <PageHead title={t.services.title} lead={t.services.lead} />
      <section className="wrap section" id="flota">
        <h2>{t.fleet.title}</h2>
        <p className="intro">{t.fleet.intro}</p>
        <Fleet l={l} />
        <div className="two">
          <div><h3>{t.services.insuredTitle}</h3><p>{t.services.insured}</p></div>
          <div><h3>{t.services.partnersTitle}</h3><p>{t.services.partners}</p></div>
        </div>
        <Gap l={l}>{t.fleet.gap}</Gap>
      </section>
      <div className="band">
        <div className="wrap section two two-top">
          <section id="partiale"><h2>{t.partial.title}</h2><p>{t.partial.text}</p></section>
          <section id="complete"><h2>{t.full.title}</h2><p>{t.full.text}</p></section>
        </div>
      </div>
      <Offer l={l} />
    </>
  )
}

export const Contact = ({ l }: P) => {
  const { contact: t, ui, address, offer } = T[l]
  return (
    <>
      <PageHead title={t.title} lead={t.lead} />
      <div className="wrap section">
        <dl className="contact">
          <div className="phones"><dt>{ui.mobile}</dt>{MOBILES.map((n) => <dd key={n}><Tel n={n} l={l} /></dd>)}</div>
          <div><dt>{ui.email}</dt><dd><Mail /></dd></div>
          <div><dt>{ui.fax}</dt><dd className="nb">{shown(FAX, l)}</dd></div>
          <div>
            <dt>{ui.address}</dt>
            <dd>{address.map((a) => <span key={a}>{a}<br /></span>)}<a href={MAP}>{ui.map}</a></dd>
          </div>
        </dl>
        <Gap l={l}>{t.gapHours}</Gap>
        <Gap l={l}>{t.gapLegal}</Gap>
      </div>
      <section className="band">
        <div className="wrap section"><h2>{offer.title}</h2><p className="lead">{offer.text}</p><Actions l={l} /></div>
      </section>
    </>
  )
}
