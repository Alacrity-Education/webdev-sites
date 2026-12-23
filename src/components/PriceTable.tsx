import React from 'react'
import type { Price, PriceGroup } from '@/types'
import { joined } from './Md'
import { OrderButton } from './OrderButton'

const Row: React.FC<{ name: string; price: Price; item: string; total?: boolean }> = ({ name, price: [net, vat, sum], item, total }) => (
  <tr className={total ? 'total' : undefined}>
    <th scope="row">{joined(name)}</th>
    <td data-label="fără TVA">{net}</td>
    <td data-label="TVA">{vat}</td>
    <td className="sum">
      {sum}
      <span className="unit"> lei</span>
    </td>
    <td className="add">
      <OrderButton item={item} />
    </td>
  </tr>
)

/** Prices in lei, as on the company's price list. On phones each row is stacked. */
export const PriceTable: React.FC<{ group: PriceGroup }> = ({ group: g }) => (
  <table className="prices">
    <caption className="sr">{g.title}, prețuri în lei</caption>
    <thead>
      <tr>
        <th scope="col">Componentă</th>
        <th scope="col">Fără TVA</th>
        <th scope="col">TVA</th>
        <th scope="col">Total, lei</th>
        <th scope="col">
          <span className="sr">Comandă</span>
        </th>
      </tr>
    </thead>
    <tbody>
      {g.rows.map((r) => (
        <Row item={`${g.short}: ${r.name}`} key={r.name} name={r.name} price={r.price} />
      ))}
      {g.totals?.map((r) => (
        <Row item={`${g.short}: ${r.name}`} key={r.name} name={r.name} price={r.price} total />
      ))}
    </tbody>
  </table>
)
