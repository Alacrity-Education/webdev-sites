import { company, say } from '@/data'
import { T, type Lang } from '@/lib/i18n'
import type { Desk } from '@/lib/types'
import { joined } from './Text'

const Hours = ({ desk, lang }: { desk: Desk; lang: Lang }) => (
  <dl className="hours">
    {desk.hours.map((h) => (
      <div key={h.time}>
        <dt>{joined(say(h.days, lang))}</dt>
        <dd>{joined(h.time)}</dd>
      </div>
    ))}
  </dl>
)

/** The shop and the offers desk have their own phone and hours. */
export const Desks = ({ lang, title }: { lang: Lang; title?: string }) => {
  const H = title ? 'h3' : 'h2'
  return (
    <section className="section desks">
      <div className="wrap">
        {title && <h2>{title}</h2>}
        <div className="desk-grid">
          {company.desks.map((d) => (
            <div key={d.id} className={`desk desk-${d.id}`}>
              <H>{say(d.title, lang)}</H>
              <p>
                <span className="soft">{say(d.phoneLabel, lang)} </span>
                <a className="phone" href={d.phone.href}>{joined(d.phone.label)}</a>
              </p>
              {d.id === 'shop' ? <p>{joined(company.address[lang].join(', '))}</p> : <p><a href={`mailto:${company.email}`}>{company.email}</a></p>}
              <Hours desk={d} lang={lang} />
            </div>
          ))}
        </div>
        <p className="note">{say(company.hoursNote, lang)}</p>
      </div>
    </section>
  )
}

/** On a product page: who to ask, with the subject of the e-mail already written. */
export const Ask = ({ lang, about }: { lang: Lang; about: string }) => {
  const t = T[lang]
  const offers = company.desks[1]!
  return (
    <aside className="ask" aria-labelledby="ask">
      <h2 id="ask">{t.ask}</h2>
      <p>{t.askText}</p>
      <p className="actions">
        <a className="button strong" href={offers.phone.href}>{t.call}: {joined(offers.phone.label)}</a>
        <a className="button" href={`mailto:${company.email}?subject=${encodeURIComponent(t.subject + about)}`}>{t.write}</a>
      </p>
      <Hours desk={offers} lang={lang} />
    </aside>
  )
}
