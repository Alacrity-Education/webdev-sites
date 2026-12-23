import React from 'react'
import { Picture } from '@/components/Picture'
import type { Photo } from '@/types'

type Props = {
  rows: [number, number][]
  note: string
  missing: string
  speciesTitle: string
  speciesText: string
  species: string[]
  photo: Photo
  caption: string
}

/** Packages and prices. Each row draws its butterflies, 25 on a line, so the sizes can be compared. */
export const PriceList: React.FC<Props> = ({ rows, note, missing, speciesTitle, speciesText, species, photo, caption }) => (
  <section className="band">
    <div className="wrap prices">
      <div>
        <table>
          <caption className="sr">Prețuri pe pachete, sezonul 2025</caption>
          <thead>
            <tr>
              <th scope="col">Număr de fluturi</th>
              <th scope="col">Preț*</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([count, price]) => (
              <tr key={count}>
                <th scope="row">
                  <span>{count}</span>
                  <span aria-hidden="true" className="flock" style={{ '--rows': count / 25 } as React.CSSProperties} />
                </th>
                <td>{price}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="note">{note}</p>
        <p className="missing">
          <strong>De completat:</strong> {missing}
        </p>
      </div>
      <div className="species">
        <h2>{speciesTitle}</h2>
        <p>{speciesText}</p>
        <ul lang="la">
          {species.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <figure>
          <Picture media={photo.image} priority />
          <figcaption>{caption}</figcaption>
        </figure>
      </div>
    </div>
  </section>
)
