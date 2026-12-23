import React from 'react'

import { A } from '@/components/Md'
import { Phone } from '@/components/Phone'
import { getCompany, getFooter } from '@/data/site'

export async function Footer() {
  const [{ address, contact, name, kind, official }, { group, notice, pages }] = await Promise.all([getCompany(), getFooter()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{name}</h2>
            <p>{kind}</p>
            <address>
              {address}
              <br />
              <Phone className="tap" number={contact.phone} />
              <br />
              <a className="tap" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </address>
          </div>
          <nav aria-label="Paginile site-ului">
            <h2>Pagini</h2>
            <ul className="footer-pages">
              {pages.map((l) => (
                <li key={l.href}>
                  <A className="tap" href={l.href}>
                    {l.label}
                  </A>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>Companiile Scutul Negru</h2>
            <ul>
              {group.map((g) => (
                <li key={g.label}>
                  {g.href ? (
                    <A className="tap" href={g.href}>
                      {g.label}
                    </A>
                  ) : (
                    <span className="tap">{g.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="urgent">
          În caz de urgență, sunați la <a href="tel:112">112</a>.
        </p>
        <p className="footer-notice">
          {notice} <A href={official.url}>{official.label}</A>
        </p>
      </div>
      <Phone className="call-bar" icon number={contact.phone} verb="shown" />
    </footer>
  )
}
