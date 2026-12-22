import React from 'react'
import { Drawing } from '@/components/Drawing'
import { Picture } from '@/components/Picture'
import { getProducts } from '@/data/site'
import type { Media, Piece } from '@/types'

export const Aggregates = async ({ title, text, image }: { title: string; text: string; image: Media }) => {
  const { aggregates } = await getProducts()
  return (
    <section className="band" id="agregate">
      <div className="wrap split">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
          <table className="sizes">
            <thead>
              <tr>
                <th scope="col">Sort</th>
                <th scope="col">Dimensiune</th>
              </tr>
            </thead>
            <tbody>
              {aggregates.map((a) => (
                <tr key={a.name + a.size}>
                  <th scope="row">{a.name}</th>
                  <td>{a.size}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <figure>
          <Picture media={image} />
        </figure>
      </div>
    </section>
  )
}

const Row: React.FC<{ title: string; pieces: Piece[] }> = ({ title, pieces }) => (
  <>
    <h3>{title}</h3>
    <ul className="pieces">
      {pieces.map((p) => (
        <li key={p.label}>
          <Drawing piece={p} />
          <span>
            <span className="sr">{p.name} </span>
            {p.label}
          </span>
        </li>
      ))}
    </ul>
  </>
)

/** Setts, kerbs and slabs, drawn to one scale from the published sizes. */
export const Dressed = async ({ title, text, note, unclearTitle }: { title: string; text: string; note: string; unclearTitle: string }) => {
  const p = await getProducts()
  return (
    <section className="band tint" id="cioplitura">
      <div className="wrap">
        <h2>{title}</h2>
        <p className="measure">{text}</p>
        <Row pieces={p.setts} title="Calupuri" />
        <Row pieces={p.kerbs} title="Borduri" />
        <Row pieces={p.slabs} title="Plăci tăiate" />
        <p className="note">{note}</p>
        <div className="pair">
          <div>
            <h3>Fără dimensiuni publicate</h3>
            <ul className="ticks">
              {p.loose.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
          <div className="missing">
            <h3>{unclearTitle}</h3>
            <ul>
              {p.unclear.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export const Sawn = async ({ title, text, image }: { title: string; text: string; image: Media }) => {
  const { sawn } = await getProducts()
  return (
    <section className="band" id="taiate">
      <div className="wrap split flip">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="pair">
            {sawn.map((s) => (
              <div key={s.material}>
                <h3>{s.material}</h3>
                <ul className="ticks">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <figure>
          <Picture media={image} />
        </figure>
      </div>
    </section>
  )
}
