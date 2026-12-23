import React from 'react'
import { A, joined } from '@/components/Md'
import { getContact } from '@/data/site'

/** The three ways to buy, on the one large green area of the site. */
export const Order = async ({ title }: { title: string }) => {
  const c = await getContact()
  return (
    <section className="order">
      <div className="wrap">
        <h2>{title}</h2>
        <ul>
          <li>
            <h3>La telefon</h3>
            <a className="order-big" href={c.mobileHref}>
              {c.mobile}
            </a>
            <p>7 zile din 7, 24 de ore pe zi</p>
          </li>
          <li>
            <h3>Prin e-mail</h3>
            <a className="order-big" href={`mailto:${c.email}`}>
              {c.email}
            </a>
            <p>Scrieți ce produse vă trebuie și în ce cantitate.</p>
          </li>
          <li>
            <h3>La depozit</h3>
            <p className="order-address">{joined(c.address)}</p>
            <p>
              {c.hours.map((h) => (
                <span key={h.days}>
                  {h.days}: {h.time}
                  <br />
                </span>
              ))}
              {c.callFirst}
            </p>
            <p>
              <A href="/contact#harta">Cum ajungeți</A>
            </p>
          </li>
        </ul>
      </div>
    </section>
  )
}
