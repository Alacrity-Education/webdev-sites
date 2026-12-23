import React from 'react'
import { joined } from '@/components/Md'
import { OrderButtons } from '@/components/OrderButtons'

type Props = { title: string; price: string; unit: string; list: string[]; delivery: string; confirm: string; subject: string }

/** One package with its price, what it includes and its conditions. */
export const Offer: React.FC<Props> = ({ title, price, unit, list, delivery, confirm, subject }) => (
  <section className="band">
    <div className="wrap offer">
      <div className="offer-price">
        <h2>{title}</h2>
        <p>
          <strong>{price}</strong> {unit}
        </p>
      </div>
      <div className="prose">
        <h3>În abonament intră</h3>
        <ul className="bullets">
          {list.map((l) => (
            <li key={l}>{joined(l)}</li>
          ))}
        </ul>
        <p>{delivery}</p>
        <p>
          <strong>{confirm}</strong>
        </p>
        <OrderButtons subject={subject} />
      </div>
    </div>
  </section>
)
