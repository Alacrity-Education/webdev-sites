import { Photo } from '@/components/Photo'
import { StreetMap } from '@/components/StreetMap'
import { english as t } from '@/content/en'
import { company, mobile, phones, photo } from '@/lib/data'
import { PATHS } from '@/lib/routes'
import { Hero } from './Hero'

export const English = () => (
  <>
    <Hero
      id="products"
      lang="en"
      title={t.title}
      lead={t.lead}
      link={{ label: t.productsLink, href: PATHS.ro.products! }}
      rack={t.products}
      products={PATHS.ro.products!}
    />
    <div className="wrap"><p className="note">{t.productsNote}</p></div>
    <section id="about" className="wrap section split">
      <div className="prose">
        <h2>{t.aboutTitle}</h2>
        {t.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p className="note">{t.certificate}</p>
      </div>
      <Photo media={photo(1)} lang="en" />
    </section>
    <section className="red section">
      <div className="wrap">
        <h2>{t.missionTitle}</h2>
        <blockquote>“{t.mission}”</blockquote>
      </div>
    </section>
    <section id="contact" className="wrap section visit">
      <div>
        <h2>{t.contact}</h2>
        <p className="big">
          {phones('en').map((p) => (
            <a key={p.href} className="line" href={p.href}>
              {p.label}
            </a>
          ))}
          <a className="line" href={mobile('en').href}>
            {mobile('en').label} ({t.mobile})
          </a>
        </p>
        <p className="big">
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </p>
        <p className="big">
          {company.address.en.map((l) => (
            <span key={l} className="line">
              {l}
            </span>
          ))}
        </p>
        <p>{t.hours}</p>
      </div>
      <StreetMap lang="en" />
    </section>
  </>
)
