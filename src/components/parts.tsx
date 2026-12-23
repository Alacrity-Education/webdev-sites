import type { ReactNode } from 'react'
import { CATEGORIES, href, site, type Lang, type Product } from '@/site/routes'
import { READ, T } from '@/site/strings'

export type PageProps = { lang: Lang }

/** Share of the row each cut-out takes, so that a stick and a tub look true to size beside each other. */
const WIDTH: Record<string, number> = { bat: 208, cornet: 176, caserola: 243, vafa: 262, sandwich: 215, premium: 176 }

/** The six forms in a row, as in the strip above the firm's own logo. */
export const Shelf = ({ lang, skip }: { lang: Lang; skip?: string }) => (
  <ul className="shelf" data-few={skip ? '' : undefined}>
    {CATEGORIES.filter((c) => c.key !== skip).map((c) => (
      <li key={c.key} style={{ flexGrow: WIDTH[c.key] }}>
        <a href={href(c.key, lang)}>
          <img alt="" height={c.h} src={`/images/fel-${c.key}.webp`} width={c.w} />
          <span>{c.name[lang]}</span>
        </a>
      </li>
    ))}
  </ul>
)

/** The wave from the firm's header, between the blue of the freezer and the white page. */
export const Wave = ({ to = 'white' }: { to?: 'white' | 'pale' }) => (
  <svg aria-hidden="true" className="wave" data-to={to} preserveAspectRatio="none" viewBox="0 0 1440 90">
    <path className="wave-line" d="M0 62C130 92 250 60 370 30S560 2 690 34S900 82 1040 48S1290 -4 1440 34V90H0Z" />
    <path className="wave-fill" d="M0 74C130 104 250 72 370 42S560 14 690 46S900 94 1040 60S1290 8 1440 46V91H0Z" />
  </svg>
)

export const TitleBand = ({ title, lead, crumb, lang, children }: { title: string; lead?: string; crumb?: boolean; lang: Lang; children?: ReactNode }) => (
  <div className="title-band">
    <div className="wrap">
      {crumb && (
        <nav aria-label={T[lang].crumbs} className="crumb">
          <a href={href('products', lang)}>{T[lang].nav.products}</a> <span aria-hidden="true">/</span>
        </nav>
      )}
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  </div>
)

export const Specs = ({ p, lang }: { p: Product; lang: Lang }) => {
  const t = T[lang]
  return (
    <dl className="specs">
      <div>
        <dt>{t.weight}</dt>
        <dd>{p.grams} g</dd>
      </div>
      <div>
        <dt>{t.volume}</dt>
        <dd>{p.ml} ml</dd>
      </div>
      <div>
        <dt>{t.pack}</dt>
        <dd>
          {p.pack[lang].map((x) => (
            <span key={x}>{x}</span>
          ))}
        </dd>
      </div>
      {p.maker && (
        <div>
          <dt>{t.maker}</dt>
          <dd>
            <span>{p.maker}</span>
            <span>
              {t.distributor}: {site.company}
            </span>
          </dd>
        </div>
      )}
    </dl>
  )
}

export const Todo = ({ lang, children }: PageProps & { children: ReactNode }) => (
  <p className="todo">
    <strong>{T[lang].todo}:</strong> {children}
  </p>
)

/** Where the facts come from. Nothing on the firm's pages is dated. */
export const Source = ({ lang }: PageProps) => (
  <p className="source">
    {lang === 'ro' ? (
      <>
        Datele sunt cele de pe <a href={site.official}>aticream.ro</a>, citit la {READ.ro}. Paginile firmei nu au dată, așa
        că sunați înainte să vă bazați pe ele.
      </>
    ) : (
      <>
        Data from <a href={site.official}>aticream.ro</a>, read on {READ.en}. The company’s pages are not dated, so please
        call before relying on them.
      </>
    )}
  </p>
)

export const Phones = () => (
  <>
    {site.phones.map((p) => (
      <a className="nw" href={`tel:${p.tel}`} key={p.tel}>
        {p.text}
      </a>
    ))}
  </>
)

/** Phone, sales and e-mail in one blue band, at the end of every page except Contact. */
export const ContactBand = ({ lang }: PageProps) => {
  const t = T[lang]
  const sales = site.people[0]
  return (
    <section className="band">
      <div className="wrap band-grid">
        <div>
          <h2>{t.band.title}</h2>
          <p>{t.band.text}</p>
        </div>
        <dl>
          <div>
            <dt>{t.phoneFax}</dt>
            <dd>
              <Phones />
            </dd>
          </div>
          <div>
            <dt>
              {sales.role[lang]}: {sales.name}
            </dt>
            <dd>
              <a className="nw" href={`tel:${sales.tel}`}>
                {sales.text}
              </a>
            </dd>
          </div>
          <div>
            <dt>{t.email}</dt>
            <dd>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
