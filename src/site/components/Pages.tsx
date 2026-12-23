import Link from 'next/link'
import React from 'react'
import { getAbout, getArchive, getCompany, getGroups, getHome, getNews, getPhoto, getServices } from '../content'
import { articlePath, getRoutes, groupPath, itemPath } from '../routes'
import type { Route } from '../routes'
import { PATHS, T, day } from '../strings'
import type { Article, Group, Item, Lang, Place } from '../types'
import { Search } from './Search'
import { Shell } from './Shell'
import { Slice } from './Slice'
import { A, Ask, Body, Crumbs, PageHead, Photo, joined, mailto } from './ui'

type P = { lang: Lang }

/** The company's own four pictures of applications, by group id. */
const PHOTO: Record<number, string> = { 1: 'cake', 2: 'crisps', 3: 'drinks', 5: 'bread' }

const NewsRows: React.FC<P & { list: Article[] }> = ({ lang, list }) => (
  <ul className="news">
    {list.map((a) => (
      <li key={a.id}>
        <time dateTime={a.date}>{day(a.date, lang)}</time>
        <div>
          <h3>
            <Link href={articlePath(a)} hrefLang="ro">
              {a.title[lang]}
            </Link>
          </h3>
          <p>{joined(a.summary[lang])}</p>
        </div>
      </li>
    ))}
  </ul>
)

const Address: React.FC<P & { title: string; place: Place }> = ({ lang, title, place }) => (
  <section>
    <h2>{title}</h2>
    {place[lang].map((l) => (
      <p key={l}>{joined(l)}</p>
    ))}
    <p>
      <A className="more" href={place.map} lang={lang}>
        {T[lang].map}
      </A>
    </p>
  </section>
)

const Home: React.FC<P> = async ({ lang }) => {
  const [home, groups, news, services, c, symrise] = await Promise.all([getHome(), getGroups(), getNews(), getServices(), getCompany(lang), getPhoto('symrise')])
  const [h, t, s] = [home[lang], T[lang], services[lang]]
  const pictured = await Promise.all(groups.filter((g) => PHOTO[g.id]).map(async (g) => ({ g, photo: await getPhoto(PHOTO[g.id]!) })))
  return (
    <>
      <div className="hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>{h.title}</h1>
            <p className="lead">{joined(h.lead)}</p>
            <p className="actions">
              <Link className="btn" href={PATHS.portfolio[lang]}>
                {t.allPortfolio}
              </Link>
              <a className="btn btn-line" href={mailto(c, t.offerSubject, t.offerBody)}>
                {t.offerButton}
              </a>
            </p>
          </div>
          <Slice />
        </div>
      </div>

      <section className="band">
        <div className="wrap">
          <div className="find">
            <div>
              <h2>{h.find.title}</h2>
              <p>{h.find.text}</p>
            </div>
            <form action={PATHS.portfolio[lang]} className="search" role="search">
              <label htmlFor="q">{t.search}</label>
              <div>
                <input autoComplete="off" id="q" name="q" placeholder={t.searchHint} type="search" />
                <button className="btn" type="submit">
                  {t.searchButton}
                </button>
              </div>
            </form>
          </div>
          <ul className="tiles">
            {pictured.map(({ g, photo }) => (
              <li key={g.id}>
                <Link href={groupPath(g, lang)}>
                  <Photo className={`tile-${photo.key}`} lang={lang} media={{ ...photo, alt: '', altEn: '' }} />
                  <span>{g.title[lang]}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="more-groups">
            {groups
              .filter((g) => !PHOTO[g.id])
              .map((g) => (
                <li key={g.id}>
                  <Link href={groupPath(g, lang)}>{g.title[lang]}</Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <section className="band partners">
        <div className="wrap">
          <h2 className="sr">{h.partners.title}</h2>
          <div className="partner-main">
            <Photo lang={lang} media={symrise} />
            <div>
              <h3>{h.partners.symrise.title}</h3>
              <p>{joined(h.partners.symrise.text)}</p>
            </div>
          </div>
          <div className="partner-second">
            <h3>{h.partners.stern.title}</h3>
            <p>{joined(h.partners.stern.text)}</p>
            <p>
              <Link className="more" href={PATHS.about[lang]}>
                {h.partners.more}
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="band green">
        <div className="wrap split">
          <div>
            <h2>{h.services.title}</h2>
            <p>
              {joined(s.delivery.text)} {s.delivery.note}
            </p>
            <p>
              <Link className="btn btn-light" href={PATHS.services[lang]}>
                {h.services.more}
              </Link>
            </p>
          </div>
          <ul className="help">
            {s.items.map((i) => (
              <li key={i.title}>{i.title}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div>
            <h2>{h.news.title}</h2>
            <p>
              <Link className="more" href={PATHS.news[lang]}>
                {h.news.more}
              </Link>
            </p>
          </div>
          <NewsRows lang={lang} list={news.slice(0, 3)} />
        </div>
      </section>

      <section className="band pale">
        <div className="wrap split">
          <div>
            <h2>{h.contact.title}</h2>
            <p>{h.contact.text}</p>
          </div>
          <div className="reach">
            <p>
              <a href={c.phone.href}>{c.phone.label}</a>
            </p>
            <p>
              <a href={mailto(c, t.offerSubject, t.offerBody)}>{c.email}</a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

const Portfolio: React.FC<P> = async ({ lang }) => {
  const [groups, c] = await Promise.all([getGroups(), getCompany(lang)])
  const t = T[lang]
  return (
    <>
      <PageHead lead={t.portfolioLead} title={t.portfolio} />
      <div className="wrap band-end">
        <Search lang={lang} />
        <div className="all-groups">
          {groups.map((g) => (
            <section key={g.id}>
              <h2>
                <Link href={groupPath(g, lang)}>{g.title[lang]}</Link>
              </h2>
              <ul>
                {g.items.map((i) => (
                  <li key={i.slug.ro}>
                    <Link href={itemPath(g, i, lang)}>{i.title[lang]}</Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <Ask company={c} lang={lang} subject={t.offerSubject} />
      </div>
    </>
  )
}

const GroupPage: React.FC<P & { group: Group }> = async ({ lang, group }) => {
  const c = await getCompany(lang)
  const t = T[lang]
  const photo = PHOTO[group.id] ? await getPhoto(PHOTO[group.id]!) : null
  return (
    <>
      <PageHead
        aside={photo && <Photo className={`head-photo tile-${photo.key}`} eager lang={lang} media={photo} />}
        crumbs={<Crumbs lang={lang} trail={[{ label: t.portfolio, href: PATHS.portfolio[lang] }]} />}
        lead={group.lead[lang]}
        title={group.title[lang]}
      />
      <div className="wrap band-end">
        {group.nodes[lang].length > 0 && (
          <div className="prose">
            <Body level={2} nodes={group.nodes[lang]} />
          </div>
        )}
        <ul className="products">
          {group.items.map((i) => (
            <li key={i.slug.ro}>
              <h2>
                <Link href={itemPath(group, i, lang)}>{i.title[lang]}</Link>
              </h2>
              {i.lead[lang] && <p>{joined(i.lead[lang])}</p>}
              {i.blocks.length > 0 && (
                <ul className="dots">
                  {i.blocks.map((b) => (
                    <li key={b.id[lang]}>{joined(b.title[lang])}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <Ask company={c} lang={lang} subject={`${t.subject}: ${group.title[lang]}`} />
      </div>
    </>
  )
}

const ItemPage: React.FC<P & { group: Group; item: Item }> = async ({ lang, group, item }) => {
  const [c, news] = await Promise.all([getCompany(lang), getNews()])
  const t = T[lang]
  const title = item.title[lang]
  const full = item.blocks.filter((b) => b.nodes[lang].length)
  const bare = item.blocks.filter((b) => !b.nodes[lang].length)
  const here = [groupPath(group, 'ro'), itemPath(group, item, 'ro')]
  const related = news.filter((a) => here.includes(a.see))
  return (
    <>
      <PageHead
        crumbs={
          <Crumbs
            lang={lang}
            trail={[
              { label: t.portfolio, href: PATHS.portfolio[lang] },
              { label: group.title[lang], href: groupPath(group, lang) },
            ]}
          />
        }
        lead={item.lead[lang]}
        title={title}
      />
      <div className="wrap band-end item">
        <div className="item-main">
          {item.nodes[lang].length > 0 && (
            <div className="prose">
              <Body level={2} nodes={item.nodes[lang]} />
            </div>
          )}
          {full.length > 1 && (
            <nav aria-label={t.onPage} className="on-page">
              <ul>
                {full.map((b) => (
                  <li key={b.id[lang]}>
                    <a href={`#${b.id[lang]}`}>{joined(b.title[lang])}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {full.map((b) => (
            <section className="family" id={b.id[lang]} key={b.id[lang]}>
              <h2>{joined(b.title[lang])}</h2>
              <Body level={3} nodes={b.nodes[lang]} />
              <p>
                <a className="more" href={mailto(c, `${t.subject}: ${title}, ${b.title[lang]}`)}>
                  {t.details}
                  <span className="sr">
                    {' '}
                    {t.detailsFor} {b.title[lang]}
                  </span>
                </a>
              </p>
            </section>
          ))}
          {bare.length > 0 && (
            <section className="family" id="oferta">
              <h2>{full.length ? t.also : t.offer}</h2>
              <ul className="dots big-dots">
                {bare.map((b) => (
                  <li key={b.id[lang]}>{joined(b.title[lang])}</li>
                ))}
              </ul>
              <p>
                <a className="more" href={mailto(c, `${t.subject}: ${title}`)}>
                  {t.details}
                  <span className="sr">
                    {' '}
                    {t.detailsFor} {title}
                  </span>
                </a>
              </p>
            </section>
          )}
          {related.length > 0 && (
            <section className="family">
              <h2>{t.news}</h2>
              <NewsRows lang={lang} list={related} />
            </section>
          )}
          <Ask company={c} lang={lang} subject={`${t.subject}: ${title}`} />
        </div>
        {group.items.length > 1 && (
          <nav aria-label={t.inGroup} className="siblings">
            <h2>{group.title[lang]}</h2>
            <ul>
              {group.items.map((i) => (
                <li key={i.slug.ro}>
                  <Link aria-current={i === item || i.slug.ro === item.slug.ro ? 'page' : undefined} href={itemPath(group, i, lang)}>
                    {i.title[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </>
  )
}

const ServicesPage: React.FC<P> = async ({ lang }) => {
  const [all, c] = await Promise.all([getServices(), getCompany(lang)])
  const s = all[lang]
  return (
    <>
      <PageHead lead={s.lead} title={s.title} />
      <div className="wrap band-end">
        <ul className="services">
          {s.items.map((i) => (
            <li key={i.title}>
              <h2>{i.title}</h2>
              <p>{joined(i.text)}</p>
            </li>
          ))}
        </ul>
        <section className="delivery">
          <h2>{s.delivery.title}</h2>
          <p className="lead">{joined(s.delivery.text)}</p>
          <p>
            {s.delivery.note} <a href={c.phone.href}>{c.phone.label}</a>
          </p>
        </section>
        <Ask company={c} lang={lang} subject={T[lang].offerSubject} />
      </div>
    </>
  )
}

const AboutPage: React.FC<P> = async ({ lang }) => {
  const [all, symrise, back, test, dough] = await Promise.all([getAbout(), getPhoto('symrise'), getPhoto('deutscheback'), getPhoto('test'), getPhoto('dough')])
  const [a, t] = [all[lang], T[lang]]
  return (
    <>
      <PageHead lead={a.lead} title={a.title} />
      <div className="wrap band-end">
        <ol className="history">
          {a.history.map((e) => (
            <li key={e.year}>
              <p className="year">{e.year}</p>
              <div>
                <h2>{e.title}</h2>
                <p>{joined(e.text)}</p>
                {e.photos && (
                  <figure>
                    <div>
                      <Photo lang={lang} media={test} />
                      <Photo lang={lang} media={dough} />
                    </div>
                    <figcaption>{t.photoFrom}</figcaption>
                  </figure>
                )}
              </div>
            </li>
          ))}
        </ol>
        <div className="two">
          <section>
            <h2>{a.symrise.title}</h2>
            <p>{joined(a.symrise.text)}</p>
          </section>
          <section>
            <h2>{a.chain.title}</h2>
            <p>{joined(a.chain.text)}</p>
          </section>
        </div>
        <ul className="logos">
          {[
            { m: symrise, href: 'https://www.symrise.com/', name: 'Symrise' },
            { m: back, href: 'https://deutscheback.de/', name: 'DeutscheBack' },
            { m: null, href: 'https://muehlenchemie.com/', name: 'Mühlenchemie' },
          ].map((l) => (
            <li key={l.name}>
              {l.m && <Photo lang={lang} media={{ ...l.m, alt: '', altEn: '' }} />}
              <A href={l.href} lang={lang}>
                {t.visit} {l.name}
              </A>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

const NewsPage: React.FC<P> = async ({ lang }) => {
  const [news, archive] = await Promise.all([getNews(), getArchive()])
  const t = T[lang]
  return (
    <>
      <PageHead lead={t.newsLead} title={t.news} />
      <div className="wrap band-end">
        <NewsRows lang={lang} list={news} />
        <section className="archive">
          <h2>{t.archive}</h2>
          <p>{t.archiveText}</p>
          <ul>
            {archive.items.map((a) => (
              <li key={a.href}>
                <time dateTime={a.date}>{day(a.date, lang)}</time>
                <A href={a.href} lang={lang}>
                  {a[lang]}
                </A>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}

const ArticlePage: React.FC<{ article: Article }> = async ({ article: a }) => {
  const [routes, c] = await Promise.all([getRoutes(), getCompany('ro')])
  const t = T.ro
  const see = routes.find((r) => r.path.ro === a.see)
  if (!see) throw new Error(`content/news: "see" of ${a.slug} is not a page: ${a.see}`)
  const label = see.kind === 'item' ? see.item.title.ro : see.kind === 'group' ? see.group.title.ro : ''
  return (
    <>
      <PageHead crumbs={<Crumbs lang="ro" trail={[{ label: t.news, href: PATHS.news.ro }]} />} lead={a.summary.ro} title={a.title.ro}>
        <p className="dated">
          {t.published} <time dateTime={a.date}>{day(a.date, 'ro')}</time>
        </p>
      </PageHead>
      <div className="wrap band-end">
        <div className="prose article">
          <Body level={2} nodes={a.body} />
          <p className="article-links">
            <A href={a.pdf}>{t.pdf}</A>
          </p>
          <p>
            {t.seeAlso}: <Link href={a.see}>{label}</Link>
          </p>
        </div>
        <Ask company={c} lang="ro" subject={`${t.subject}: ${a.title.ro}`} />
      </div>
    </>
  )
}

const ContactPage: React.FC<P> = async ({ lang }) => {
  const c = await getCompany(lang)
  const t = T[lang]
  return (
    <>
      <PageHead lead={t.contactLead} title={t.contact}>
        <div className="reach">
          <p>
            <a href={c.phone.href}>{c.phone.label}</a>
          </p>
          <p>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
        </div>
      </PageHead>
      <div className="wrap band-end">
        <div className="places">
          <Address lang={lang} place={c.office} title={t.office} />
          <Address lang={lang} place={c.warehouse} title={t.warehouse} />
          <section>
            <h2>{t.fax}</h2>
            <p>{c.fax.label}</p>
          </section>
        </div>
        <section className="ask">
          <h2>{t.offerTitle}</h2>
          <ul className="dots">
            {t.offerList.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          <p className="actions">
            <a className="btn" href={mailto(c, t.offerSubject, t.offerBody)}>
              {t.offerButton}
            </a>
          </p>
        </section>
        <p className="placeholder">{t.placeholder}</p>
      </div>
    </>
  )
}

export const RoutePage: React.FC<{ lang: Lang; route: Route }> = ({ lang, route: r }) => (
  <Shell lang={lang} path={r.path}>
    {r.kind === 'home' && <Home lang={lang} />}
    {r.kind === 'portfolio' && <Portfolio lang={lang} />}
    {r.kind === 'services' && <ServicesPage lang={lang} />}
    {r.kind === 'about' && <AboutPage lang={lang} />}
    {r.kind === 'news' && <NewsPage lang={lang} />}
    {r.kind === 'contact' && <ContactPage lang={lang} />}
    {r.kind === 'group' && <GroupPage group={r.group} lang={lang} />}
    {r.kind === 'item' && <ItemPage group={r.group} item={r.item} lang={lang} />}
    {r.kind === 'article' && <ArticlePage article={r.article} />}
  </Shell>
)
