import React from 'react'
import type { Media } from '@/types'
import { joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'

type Price = { name: string; note?: string; price: string }

export const Prices: React.FC<{ title: string; text?: string[]; groups: { name: string; items: Price[] }[] }> = ({ title, text, groups }) => (
  <>
    <div className="stack">
      <h2>{joined(title)}</h2>
      <Paragraphs text={text} />
    </div>
    {groups.map((g) => (
      <table className="prices" key={g.name}>
        <caption>{g.name}</caption>
        <thead className="sr">
          <tr>
            <th scope="col">Serviciu</th>
            <th scope="col">Preț</th>
          </tr>
        </thead>
        <tbody>
          {g.items.map((p) => (
            <tr key={p.name}>
              <th scope="row">
                {joined(p.name)}
                {p.note && <span>{joined(p.note)}</span>}
              </th>
              <td>{p.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    ))}
  </>
)

type Device = { id?: string; name: string; what: string; text: string; image: Media }

export const Devices: React.FC<{ title: string; text?: string[]; items: Device[] }> = ({ title, text, items }) => (
  <>
    <div className="stack">
      <h2>{joined(title)}</h2>
      <Paragraphs text={text} />
    </div>
    <ul className="devices">
      {items.map((d) => (
        <li id={d.id} key={d.name}>
          <Picture media={d.image} sizes="(min-width: 60rem) 23rem, (min-width: 38rem) 45vw, 92vw" />
          <h3>{d.what}</h3>
          <p className="muted">{d.name}</p>
          <p>
            <Md>{d.text}</Md>
          </p>
        </li>
      ))}
    </ul>
  </>
)

export const Gallery: React.FC<{ title: string; text?: string[]; items: { image: Media; caption: string }[] }> = ({ title, text, items }) => (
  <>
    <div className="stack">
      <h2>{title}</h2>
      <Paragraphs text={text} />
    </div>
    <div className="gallery">
      {items.map((x) => (
        <figure key={x.image.url}>
          <Picture media={x.image} sizes="(min-width: 48rem) 36rem, 92vw" />
          <figcaption>{x.caption}</figcaption>
        </figure>
      ))}
    </div>
  </>
)

export const People: React.FC<{ title: string; text?: string[]; items: { name: string; role: string }[]; image: Media }> = ({ title, text, items, image }) => (
  <div className="split split-top">
    <div className="stack">
      <h2>{title}</h2>
      <Paragraphs text={text} />
      <ul className="people">
        {items.map((p) => (
          <li key={p.name}>
            <strong>{p.name}</strong>
            <span>{p.role}</span>
          </li>
        ))}
      </ul>
    </div>
    <figure>
      <Picture className="photo" media={image} sizes="(min-width: 56rem) 36rem, 92vw" />
      <figcaption>Echipa în 2016</figcaption>
    </figure>
  </div>
)
