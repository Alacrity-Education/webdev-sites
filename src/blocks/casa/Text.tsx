import React from 'react'

import type { Img, LinkItem } from '@/components/casa/content'
import { A, Button, Missing, nb, Photo, Rich, Section, type Common } from '@/components/casa/ui'

const Note: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="small note">
      <Rich text={text} />
    </p>
  ) : null

export const Prose: React.FC<
  Common & {
    paragraphs: string[]
    image?: Img
    caption?: string
    links?: LinkItem[]
    missing?: string
  }
> = ({ id, tint, heading, paragraphs, image, caption, links, missing }) => (
  <section id={id} className={tint ? 'section section--tint' : 'section'}>
    <div className={image ? 'wrap split' : 'wrap'}>
      <div className="prose">
        {heading && <h2 className="heading">{nb(heading)}</h2>}
        {paragraphs.map((p) => (
          <p key={p}>
            <Rich text={p} />
          </p>
        ))}
        <Missing text={missing} />
        {links && (
          <p className="buttons more">
            {links.map((l) => (
              <Button key={l.href} link={l} line />
            ))}
          </p>
        )}
      </div>
      {image && (
        <figure className="figure">
          <Photo image={image} crop={1.5} sizes="(max-width: 900px) 100vw, 600px" />
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)

/** Two columns: a subject and what belongs to it. */
export const Rows: React.FC<
  Common & { items: [string, string][]; note?: string; missing?: string; link?: LinkItem }
> = ({ items, note, ...section }) => (
  <Section {...section}>
    <dl className="rows">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>
            <Rich text={v} />
          </dd>
        </div>
      ))}
    </dl>
    <Note text={note} />
  </Section>
)

/** A wide photo with its text underneath. */
export const Feature: React.FC<{ image: Img; heading: string; text: string; link: LinkItem }> = ({
  image,
  heading,
  text,
  link,
}) => (
  <section className="feature">
    <Photo image={image} crop={2.2} sizes="100vw" />
    <div className="wrap split">
      <h2 className="heading">{nb(heading)}</h2>
      <div>
        <p>{nb(text)}</p>
        <p className="more">
          <Button link={link} />
        </p>
      </div>
    </div>
  </section>
)

/** One photo beside a short list of pages. */
export const Groups: React.FC<{
  image: Img
  caption: string
  items: { title: string; text: string; link: LinkItem }[]
}> = ({ image, caption, items }) => (
  <section className="section">
    <div className="wrap split split--flip">
      <ul className="groups">
        {items.map((g) => (
          <li key={g.title}>
            <h2>{g.title}</h2>
            <p>{nb(g.text)}</p>
            <p>
              <A href={g.link.href}>{g.link.label}</A>
            </p>
          </li>
        ))}
      </ul>
      <figure className="figure">
        <Photo image={image} crop={1.2} sizes="(max-width: 900px) 100vw, 600px" />
        <figcaption>{caption}</figcaption>
      </figure>
    </div>
  </section>
)

/** Each photo opens in full size. */
export const Gallery: React.FC<
  Common & { images: { image: Img; caption: string }[]; note?: string; link?: LinkItem }
> = ({ images, note, ...section }) => (
  <Section {...section}>
    <div className="gallery">
      {images.map(({ image, caption }) => (
        <figure key={image.id} className="figure">
          <a href={image.variants?.at(-1)?.url ?? image.url}>
            <Photo image={image} crop={1.5} sizes="(max-width: 700px) 100vw, 620px" />
          </a>
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>
    <Note text={note} />
  </Section>
)

const lei = (v: string) => (/^\d/.test(v) ? `${v} lei` : v)

/** Cinema tickets: before and after 16:00, 2D and 3D. */
export const Prices: React.FC<
  Common & {
    /** [who, 2D before, 3D before, 2D after, 3D after] */
    rows: [string, string, string, string, string][]
    /** [who, 2D, 3D], the same all day */
    flat: [string, string, string][]
    after: string
    note: string
  }
> = ({ rows, flat, after, note, ...section }) => (
  <Section {...section}>
    <div className="prices">
      <table>
        <caption>Până la ora 16:00 și după</caption>
        <thead>
          <tr>
            <td rowSpan={2} />
            <th colSpan={2} scope="colgroup">
              Până la 16:00
            </th>
            <th colSpan={2} scope="colgroup">
              După 16:00
            </th>
          </tr>
          <tr>
            {['2D', '3D', '2D', '3D'].map((d, i) => (
              <th key={i} scope="col">
                {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([who, ...p]) => (
            <tr key={who}>
              <th scope="row">{who}</th>
              {p.map((v, i) => (
                <td key={i}>{lei(v)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <table>
        <caption>La orice oră</caption>
        <thead>
          <tr>
            <td />
            <th scope="col">2D</th>
            <th scope="col">3D</th>
          </tr>
        </thead>
        <tbody>
          {flat.map(([who, ...p]) => (
            <tr key={who}>
              <th scope="row">{who}</th>
              {p.map((v, i) => (
                <td key={i}>{lei(v)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <p className="note">{after}</p>
    <Note text={note} />
  </Section>
)
