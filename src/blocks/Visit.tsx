import React from 'react'
import { A } from '@/components/Md'
import { getLab } from '@/data/site'
import { tel } from '@/utilities/phone'

export const Address: React.FC = async () => (
  <address>
    {(await getLab()).address.map((l) => (
      <span className="line" key={l}>
        {l}
      </span>
    ))}
  </address>
)

export const Phones: React.FC = async () => {
  const { contact } = await getLab()
  return [contact.phone, contact.mobile].map((n) => (
    <a className="phone" href={tel(n)} key={n}>
      {n}
    </a>
  ))
}

export const Hours: React.FC<{ large?: boolean }> = async ({ large }) => (
  <dl className={large ? 'hours hours-large' : 'hours'}>
    {(await getLab()).hours.map((h) => (
      <div key={h.label}>
        <dt>{h.label}</dt>
        <dd>
          <span className="time">{h.time.replace('–', '⁠–⁠')}</span>
          {h.days && <span className="line">{h.days}</span>}
        </dd>
      </div>
    ))}
  </dl>
)

export const directions = (address: string[]) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.join(', '))}`

/** Front page, last section: hours, address, phones on the brand colour. */
export const Visit: React.FC<{ title: string }> = async ({ title }) => {
  const { address } = await getLab()
  return (
    <section className="visit">
      <div className="wrap">
        <h2>{title}</h2>
        <div className="visit-grid">
          <Hours />
          <div>
            <h3>Adresa</h3>
            <Address />
            <p>
              <A href={directions(address)}>Căutați adresa pe Google Maps</A>
            </p>
          </div>
          <div>
            <h3>Sunați înainte să veniți</h3>
            <Phones />
          </div>
        </div>
      </div>
    </section>
  )
}
