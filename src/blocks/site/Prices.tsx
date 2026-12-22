import React from 'react'

import { getFooter, getPrices, type Img, type Place, type Row } from '@/components/site/content'
import { During, Until } from '@/components/site/Dated'
import { formatDate, formatRange } from '@/components/site/dates'
import { A, Buttons, type Common, Missing, nb, Photo, type Piece, Pieces, Section } from '@/components/site/ui'

const cell = (v: string | number) => nb(typeof v === 'number' ? `${v} lei` : v)

/** One price table: at most two price columns, so it fits a 320 px screen. */
export const PriceTable: React.FC<{ caption: string; first?: string; columns: string[]; rows: Row[] }> = ({
  caption,
  first = 'Camera',
  columns,
  rows,
}) => (
  <table className="prices">
    <caption>{nb(caption)}</caption>
    <thead>
      <tr>
        <th scope="col">{first}</th>
        {columns.map((c) => (
          <th key={c} scope="col">
            {nb(c)}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map(([name, ...values]) => (
        <tr key={name}>
          <th scope="row">{nb(String(name))}</th>
          {values.map((v, i) => (
            <td key={i}>{cell(v)}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)

export const PlaceTables: React.FC<{ places: Place[]; columns: string[] }> = ({ places, columns }) => (
  <div className="tables">
    {places.map((p) => (
      <div key={p.name}>
        <PriceTable caption={p.class ? `${p.name}, ${p.class}` : p.name} columns={columns} rows={p.rows} />
        {p.pdf && (
          <p className="small">
            <A href={p.pdf}>{`Pliantul cu tarife, ${p.name.toLowerCase()} (PDF)`}</A>
          </p>
        )}
      </div>
    ))}
  </div>
)

/** Room rates with their validity in the heading, and a notice once the period is over. */
export const RoomPrices: React.FC<Common & { notes?: Piece[] }> = async ({ notes, ...rest }) => {
  const { rooms, packages } = await getPrices()
  const { reception } = (await getFooter()).contact
  /** Above the tables: which packages are still to come. A package that has ended is no longer named. */
  const holidays = (ahead: typeof packages) => (
    <p className="notice">
      <strong>
        {ahead.length > 1
          ? 'În majoritatea nopților rămase din decembrie, pachetele de sărbători înlocuiesc tarifele obișnuite:'
          : 'La sfârșitul lui decembrie, pachetul de sărbători înlocuiește tarifele obișnuite:'}
      </strong>{' '}
      {ahead.map((p, i) => (
        <React.Fragment key={p.id}>
          {i > 0 && ' și '}
          <A href={`/oferte-evenimente#${p.id}`}>{nb(`${p.title} (${formatRange(p.from, p.to)})`)}</A>
        </React.Fragment>
      ))}
      . Pentru celelalte nopți, întrebați ce tarif se aplică: <a href={reception.href}>{nb(reception.number)}</a>.
    </p>
  )
  return (
    <Section {...rest} heading={`Tarife de cazare, ${formatRange(rooms.from, rooms.to)}`}>
      <Until
        day={rooms.to}
        then={
          <p className="notice">
            <strong>{nb(`Perioada acestor tarife s-a încheiat la ${formatDate(rooms.to)}.`)}</strong> Pentru tarifele
            de acum sunați la recepție: <a href={reception.href}>{nb(reception.number)}</a>.
          </p>
        }
      >
        {null}
      </Until>
      {packages.map((p) => (
        <During key={p.id} from={p.from} to={p.to}>
          <p className="notice">
            <strong>{nb(`Acum se aplică tarifele ofertei ${p.title}.`)}</strong>{' '}
            <A href={`/oferte-evenimente#${p.id}`}>Vedeți oferta</A>
          </p>
        </During>
      ))}
      <Until day={packages[0].to} then={<Until day={rooms.to}>{holidays(packages.slice(1))}</Until>}>
        {holidays(packages)}
      </Until>
      <PlaceTables places={rooms.places} columns={rooms.columns} />
      {notes && (
        <div className="prose after-table">
          <Pieces items={notes} />
        </div>
      )}
    </Section>
  )
}

/** Day entry to the pools and saunas. The official page gives no date for these prices. */
export const PoolPrices: React.FC<Common & { body: Piece[]; image?: Img; caption?: string }> = async ({
  body,
  image,
  caption,
  heading,
  missing,
  links,
  ...rest
}) => {
  const { pool, checked } = await getPrices()
  const { reception } = (await getFooter()).contact
  return (
    <Section {...rest}>
      <div className={image ? 'split split--flip' : undefined}>
        <div>
          {heading && <h2 className="heading">{nb(heading)}</h2>}
          <div className="prose">
            <Pieces items={body} />
          </div>
          <div className="pool-prices">
            <PriceTable caption="Tarife de intrare la piscine și saune" first="Vizitator" columns={pool.columns} rows={pool.rows} />
            <p className="small">
              {nb(`Tarife fără dată pe site-ul oficial, citite la ${formatDate(checked)}. Sunați înainte de vizită: `)}
              <a href={reception.href}>{nb(reception.number)}</a>.
            </p>
          </div>
          <Missing text={missing} />
          <Buttons links={links} line />
        </div>
        {image && (
          <figure>
            <Photo image={image} />
            {caption && <figcaption>{nb(caption)}</figcaption>}
          </figure>
        )}
      </div>
    </Section>
  )
}

/** A short list of prices written in the page itself, for example dishes. */
export const PriceList: React.FC<
  Common & { caption: string; first: string; columns: string[]; rows: Row[]; notes?: Piece[] }
> = ({ caption, first, columns, rows, notes, ...rest }) => (
  <Section {...rest}>
    <div className="price-list">
      <PriceTable caption={caption} first={first} columns={columns} rows={rows} />
      {notes && (
        <div className="prose">
          <Pieces items={notes} />
        </div>
      )}
    </div>
  </Section>
)
