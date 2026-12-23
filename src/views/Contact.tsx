import { StreetMap } from '@/components/StreetMap'
import { texts } from '@/content'
import { company } from '@/lib/data'
import { PATHS } from '@/lib/routes'

export const Contact = ({ lang }: { lang: 'ro' | 'hu' }) => {
  const t = texts[lang].contact
  return (
    <>
      <div className="wrap page-head">
        <h1>{t.title}</h1>
        <p className="lead">{t.lead}</p>
      </div>
      <div className="wrap section visit">
        <div>
          <dl className="details">
            <div><dt>{t.phone}</dt><dd className="big">{company.phones.map((p) => <a key={p.href} className="line" href={p.href}>{p.label}</a>)}</dd></div>
            <div><dt>{t.mobile}</dt><dd className="big"><a href={company.mobile.href}>{company.mobile.label}</a></dd></div>
            <div><dt>{t.email}</dt><dd className="big"><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>
            <div><dt>{t.address}</dt><dd className="big">{company.address[lang].map((l) => <span key={l} className="line">{l}</span>)}</dd></div>
            <div><dt>{t.hours}</dt><dd>{t.hoursText}</dd></div>
          </dl>
          <h2 id="drum">{t.way.title}</h2>
          {t.way.items.map(([from, how]) => <p key={from}><strong>{from}:</strong> {how}</p>)}
        </div>
        <StreetMap lang={lang} />
      </div>
      <div className="pale section">
        <div className="wrap split">
          <section>
            <h2>{t.ask.title}</h2>
            <ul>{t.ask.items.map((i) => <li key={i}>{i}</li>)}</ul>
            <p className="actions"><a className="button" href={PATHS[lang].products}>{t.ask.link}</a></p>
          </section>
          <section className="missing">
            <h2>{t.missing.title}</h2>
            <ul>{t.missing.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </section>
        </div>
      </div>
    </>
  )
}
