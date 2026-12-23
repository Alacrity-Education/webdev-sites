import React from 'react'
import { Gallery } from '@/components/Gallery'
import { A, Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import { T } from '@/i18n'
import type { Action, Contact, Lang, Media } from '@/types'

type L = { lang: Lang }
type Fact = { label: string; value: string }
type Table = { caption: string; head: string[]; rows: string[][] }

const Facts: React.FC<{ items: Fact[] }> = ({ items }) => (
  <dl className="facts">
    {items.map((f) => (
      <div key={f.label}>
        <dt>{f.label}</dt>
        <dd>
          <Md>{f.value}</Md>
        </dd>
      </div>
    ))}
  </dl>
)

/** Front page: one product group with a large photo and two smaller ones. */
export const Feature: React.FC<L & { title: string; text: string[]; photos: Media[]; actions?: Action[] }> = ({ title, text, photos, actions, lang }) => (
  <section className="section">
    <div className="wrap feature">
      <div className="feature-text">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} quiet />
      </div>
      <div className="feature-photos">
        {photos.map((m) => (
          <figure key={m.id}>
            <Picture lang={lang} media={m} />
            <figcaption>{lang === 'en' ? m.altEn : m.alt}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
)

/** Sheet metal with a flange cut out of it, for the operation that has no photo. */
const CutDrawing = () => (
  <svg aria-hidden="true" preserveAspectRatio="xMidYMid slice" viewBox="0 0 160 120">
    <rect fill="#00aeef" height="120" width="160" />
    <g fill="none" stroke="#231f20" strokeWidth="1.6">
      <path d="M14 14H146V106H14Z" />
      <path d="M57 32H103A11 11 0 0 1 114 43V77A11 11 0 0 1 103 88H57A11 11 0 0 1 46 77V43A11 11 0 0 1 57 32Z" />
      <circle cx="80" cy="60" r="17" />
      <circle cx="56" cy="42" r="3.4" />
      <circle cx="104" cy="42" r="3.4" />
      <circle cx="56" cy="78" r="3.4" />
      <circle cx="104" cy="78" r="3.4" />
    </g>
    <path d="M114 0V60" stroke="#fff" strokeWidth="2.4" />
    <circle cx="114" cy="60" fill="#fff" r="4" />
  </svg>
)

/** Front page: the operations, one card each. */
export const Cards: React.FC<L & { title: string; intro?: string; items: { title: string; text: string; href: string; image?: Media; focus?: string }[] }> = ({ title, intro, items, lang }) => (
  <section className="section pale">
    <div className="wrap">
      <h2>{title}</h2>
      {intro && <p className="intro">{joined(intro)}</p>}
      <ul className="cards">
        {items.map((c) => (
          <li key={c.href}>
            <a href={c.href}>
              <span className="card-photo">{c.image ? <Picture focus={c.focus} lang={lang} media={c.image} /> : <CutDrawing />}</span>
              <span className="card-text">
                <strong>{joined(c.title)}</strong>
                <span>{joined(c.text)}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

/** Front page: two product groups side by side. */
export const Pair: React.FC<L & { items: { title: string; text: string; image: Media; focus?: string; action: Action }[] }> = ({ items, lang }) => (
  <section className="section">
    <div className="wrap pair">
      {items.map((p) => (
        <article key={p.title}>
          <Picture focus={p.focus} lang={lang} media={p.image} />
          <h2>{joined(p.title)}</h2>
          <p>{joined(p.text)}</p>
          <Buttons actions={[p.action]} quiet />
        </article>
      ))}
    </div>
  </section>
)

export const About: React.FC<L & { title: string; id?: string; text: string[]; image: Media; actions?: Action[] }> = ({ title, id, text, image, actions, lang }) => (
  <section className="section line-top" id={id}>
    <div className="wrap about">
      <Picture lang={lang} media={image} />
      <div>
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} quiet />
      </div>
    </div>
  </section>
)

export const Notice: React.FC<L & { title: string; text: string; action: Action }> = ({ title, text, action }) => (
  <section className="section line-top tight">
    <div className="wrap notice">
      <h2>{title}</h2>
      <p>{joined(text)}</p>
      <Buttons actions={[action]} quiet />
    </div>
  </section>
)

/** One product, service or certificate: text on the left, photos or tables on the right. */
export const Work: React.FC<
  L & { title: string; id?: string; text?: string[]; list?: string[]; after?: string[]; photos?: Media[]; photosLast?: boolean; doc?: Media; facts?: Fact[]; tables?: Table[]; note?: string; actions?: Action[]; todo?: string }
> = ({ title, id, text, list, after, photos, photosLast, doc, facts, tables, note, actions, todo, lang }) => (
  <section className="section work" id={id}>
    <div className="wrap work-grid">
      <div className="work-text">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {list && (
          <ul className="dots">
            {list.map((l) => (
              <li key={l}>
                <Md>{l}</Md>
              </li>
            ))}
          </ul>
        )}
        <Paragraphs text={after} />
        {todo && <Todo lang={lang} text={todo} />}
        <Buttons actions={actions} quiet />
      </div>
      <div className="work-side">
        {photos && !photosLast && <Gallery lang={lang} photos={photos} />}
        {note && (
          <p className="note">
            <Md>{note}</Md>
          </p>
        )}
        {(doc || facts) && (
          <div className={doc ? 'doc' : undefined}>
            {doc && (
              <div>
                <Gallery lang={lang} photos={[doc]} />
              </div>
            )}
            {facts && <Facts items={facts} />}
          </div>
        )}
        {tables?.map((t) => (
          <table key={t.caption}>
            <caption>{t.caption}</caption>
            <thead>
              <tr>
                {t.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.rows.map(([first, ...rest]) => (
                <tr key={first}>
                  <th scope="row">{first}</th>
                  {rest.map((v, i) => (
                    <td key={i}>{joined(v)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ))}
        {photos && photosLast && <Gallery lang={lang} photos={photos} />}
      </div>
    </div>
  </section>
)

const Todo: React.FC<L & { text: string }> = ({ text, lang }) => (
  <p className="todo">
    <strong>{T[lang].todo}:</strong> {joined(text)}
  </p>
)

export const Photos: React.FC<L & { photos: Media[]; after?: string }> = ({ photos, after, lang }) => (
  <section className="section flush">
    <div className="wrap">
      <Gallery cols={4} lang={lang} photos={photos} />
      {after && (
        <p className="gallery-more">
          <Md>{after}</Md>
        </p>
      )}
    </div>
  </section>
)

/** The end of every page but Contact: how to reach the company. */
export const ContactBand: React.FC<L> = async ({ lang }) => {
  const c = await getGlobal<Contact>('contact')
  const t = T[lang]
  return (
    <section className="band">
      <div className="wrap">
        <div>
          <h2>{t.bandTitle}</h2>
          <p>{joined(t.bandText)}</p>
        </div>
        <p className="band-lines">
          <a className="band-phone" href={c.tel}>
            {c.phone[lang]}
          </a>
          <a href={`mailto:${c.email}`}>{c.email}</a>
        </p>
      </div>
    </section>
  )
}

export const ContactPage: React.FC<L & { departments: { title: string; intro: string; items: Action[] }; form: { text: string; action: Action }; todo: string[] }> = async ({ departments, form, todo, lang }) => {
  const c = await getGlobal<Contact>('contact')
  const t = T[lang]
  return (
    <section className="section flush">
      <div className="wrap contact">
        <div>
          <dl className="reach">
            <div>
              <dt>{t.phone}</dt>
              <dd>
                <a className="big" href={c.tel}>
                  {c.phone[lang]}
                </a>
              </dd>
            </div>
            <div>
              <dt>{t.email}</dt>
              <dd>
                <a className="big" href={`mailto:${c.email}`}>
                  {c.email}
                </a>
              </dd>
            </div>
            <div>
              <dt>{t.address}</dt>
              <dd>
                {c.name}
                {c.address[lang].map((l) => (
                  <React.Fragment key={l}>
                    <br />
                    {l}
                  </React.Fragment>
                ))}
              </dd>
            </div>
          </dl>
          {todo.map((x) => (
            <Todo key={x} lang={lang} text={x} />
          ))}
          <h2>{departments.title}</h2>
          <p>{joined(departments.intro)}</p>
          <ul className="departments">
            {departments.items.map((d) => (
              <li key={d.href}>
                {d.label} <a href={d.href}>{d.href.replace('tel:+40', lang === 'en' ? '+40 ' : '0').replace(/(\d{3})(\d{3})(\d{3})$/, '$1 $2 $3')}</a>
              </li>
            ))}
          </ul>
          <p>{joined(form.text)}</p>
          <Buttons actions={[form.action]} quiet />
        </div>
        <figure className="map">
          <div className="map-box">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={t.mapAlt} height={797} src="/harta.svg" width={1000} />
            <span className="pin" style={{ left: '44.6%', top: '56%' }}>
              CUSCO
            </span>
            <span style={{ left: '82%', top: '19.5%' }}>DN28</span>
            <span style={{ left: '73%', top: '33%' }}>{t.ring}</span>
            <span style={{ left: '42.5%', top: '65.5%' }}>Str. Basarabia</span>
            <span className="water" style={{ left: '82%', top: '77%' }}>
              Bahlui
            </span>
            <span style={{ left: '14%', top: '87%' }}>Brătuleni</span>
          </div>
          <figcaption>
            <A href={c.map}>{t.map}</A>
            <span>
              {t.mapCredit} <A href="https://www.openstreetmap.org/copyright">OpenStreetMap</A>
              {lang === 'en' && ' contributors'}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
