import { Photo } from '@/components/Photo'
import { StreetMap } from '@/components/StreetMap'
import { texts } from '@/content'
import { company, photo } from '@/lib/data'
import { PATHS } from '@/lib/routes'
import { Hero } from './Hero'

export const Home = ({ lang }: { lang: 'ro' | 'hu' }) => {
  const { home: t, contact } = texts[lang]
  const to = PATHS[lang]
  return (
    <>
      <Hero lang={lang} title={t.title} lead={t.lead} link={{ label: t.all, href: to.products! }} rack={t.rack} products={to.products!} />
      <section className="wrap section yard">
        <div>
          <h2>{t.yard.title}</h2>
          <p>{t.yard.text}</p>
          <p className="actions"><a className="button" href={to.about}>{t.yard.link}</a></p>
        </div>
        <Photo media={photo(1)} lang={lang} />
        <Photo media={photo(2)} lang={lang} />
      </section>
      <section className="wrap section brands-row">
        <div>
          <h2>{t.brands.title}</h2>
          <p className="note">{t.brands.note}</p>
        </div>
        <dl className="brands">
          {t.brands.items.map(([name, what]) => <div key={name}><dt>{name}</dt><dd>{what}</dd></div>)}
        </dl>
      </section>
      <section className="pale section">
        <div className="wrap visit">
          <div>
            <h2>{t.visit}</h2>
            <p className="big">{company.address[lang].map((l) => <span key={l} className="line">{l}</span>)}</p>
            <p className="big">{company.phones.map((p) => <a key={p.href} className="line" href={p.href}>{p.label}</a>)}</p>
            <p className="big"><a href={`mailto:${company.email}`}>{company.email}</a></p>
            <p><strong>{contact.hours}:</strong> {contact.hoursText}</p>
            <p className="actions"><a className="button" href={`${to.contact}#drum`}>{contact.way.title}</a></p>
          </div>
          <StreetMap lang={lang} />
        </div>
      </section>
    </>
  )
}
