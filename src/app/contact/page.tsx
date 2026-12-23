import React from 'react'
import { getContact, getGroups, mailTo } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

export default async function ContactPage() {
  const [c, groups] = await Promise.all([getContact(), getGroups()])
  return (
    <>
      <div className="wrap page-head">
        <h1>Contact</h1>
        <p className="lead">Sunați sau scrieți pentru preț, mostre și detalii despre produse.</p>
      </div>
      <div className="wrap contact">
        <section>
          <h2>{c.name}</h2>
          <dl className="ways">
            <div>
              <dt>Telefon</dt>
              <dd>
                <a href={c.phone.href}>{c.phone.label}</a>
              </dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </dd>
            </div>
          </dl>
          <div className="placeholder">
            <p>De completat:</p>
            <ul>
              {c.missing.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </section>
        <section id="oferta">
          <h2>Cereți preț, mostră sau detalii</h2>
          <p>Alegeți grupa de produse. Se deschide un e-mail către LUSOR, cu subiectul completat. Scrieți codul produsului și clasa camerei curate.</p>
          <ul className="mails">
            {groups.map((g) => (
              <li key={g.slug}>
                <a href={mailTo(c.email, `${g.id < 3 ? 'Preț, mostră, detalii' : 'Preț, detalii'} - ${g.title}`)}>{g.title}</a>
              </li>
            ))}
            <li>
              <a href={mailTo(c.email, 'Evaluare gratuită')}>Evaluare gratuită a costurilor cu materialele consumabile</a>
            </li>
          </ul>
        </section>
      </div>
    </>
  )
}

export const metadata = pageMetadata('/contact', 'Contact', 'LUSOR SRL: telefon 0744 477 380, e-mail informatii@lusor.ro. Cereți preț, mostre și detalii despre echipamentele pentru camere curate.')
