import React from 'react'

import type { Img } from '@/components/site/content'
import { A, nb, Photo, Rich, Section, type Common } from '@/components/site/ui'

/** Photos at one size, with a caption under each. */
export const Gallery: React.FC<Common & { items: { image: Img; caption: string }[] }> = ({ items, ...rest }) => (
  <Section {...rest}>
    <ul className="gallery">
      {items.map((g) => (
        <li key={g.image.id}>
          <figure>
            <Photo image={g.image} />
            <figcaption>
              <Rich text={g.caption} />
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </Section>
)

/** The four fields of work on the front page, in the order of the menu. */
export const HomeCards: React.FC<Common & { items: { title: string; text: string; href: string }[] }> = ({
  items,
  ...rest
}) => (
  <Section {...rest}>
    <ul className="fields">
      {items.map((c) => (
        <li key={c.href}>
          <h3>
            <A href={c.href}>{c.title}</A>
          </h3>
          <p>
            <Rich text={c.text} />
          </p>
        </li>
      ))}
    </ul>
  </Section>
)

/** The meaning of the name, with the dog rose: the one motif of the site. */
export const NameBand: React.FC<{ heading: string; quote: string; source: string }> = ({ heading, quote, source }) => (
  <section className="name">
    <div className="wrap">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/maces.svg" alt="" width={200} height={200} />
      <div>
        <h2 className="heading">{nb(heading)}</h2>
        <blockquote>{nb(quote)}</blockquote>
        <p className="small">
          <Rich text={source} />
        </p>
      </div>
    </div>
  </section>
)

/** The protected areas and their size. */
export const Areas: React.FC<
  Common & { caption: string; items: { name: string; code: string; size: string }[]; source: string }
> = ({ caption, items, source, ...rest }) => (
  <Section {...rest}>
    <table className="areas">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Aria</th>
          <th scope="col">Cod</th>
          <th scope="col">Suprafață</th>
        </tr>
      </thead>
      <tbody>
        {items.map((a) => (
          <tr key={a.code}>
            <th scope="row">{a.name}</th>
            <td>{a.code}</td>
            <td>{nb(a.size)}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="small areas__source">
      <Rich text={source} />
    </p>
  </Section>
)

/** The notice that every page about the project must carry. Logos as published. */
export const Funding: React.FC<{ image: Img }> = ({ image }) => (
  <section className="section funding" aria-label="Finanțarea proiectului">
    <div className="wrap">
      <Photo image={image} />
      <p>
        <Rich text="Proiect cofinanțat de Uniunea Europeană prin Fondul European de Dezvoltare Regională, Programul Operațional Infrastructură Mare 2014-2020. Conținutul acestui material nu reprezintă în mod obligatoriu poziția oficială a Uniunii Europene sau a Guvernului României. Pentru informații despre celelalte programe cofinanțate de Uniunea Europeană, vizitați [www.fonduri-ue.ro](https://www.fonduri-ue.ro/)." />
      </p>
    </div>
  </section>
)
