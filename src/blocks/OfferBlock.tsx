import React from 'react'
import { CopyText } from '@/components/CopyText'
import { joined } from '@/components/Md'
import { getContact } from '@/data/site'
import { offerMail, offerText } from '@/utilities/mail'

/** How to ask for an offer: a message ready to fill in, opened in the visitor's e-mail program or copied.
 *  `short`: one line and the button, at the end of the other pages. */
export async function OfferBlock({ short }: { short?: boolean }) {
  const c = await getContact()
  if (short)
    return (
      <section className="band tone-pale offer-short">
        <div className="wrap">
          <div>
            <h2>{c.offer.title}</h2>
            <p>
              Scrieți la <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </div>
          <p className="actions">
            <a className="btn" href={offerMail(c)}>
              Scrieți mesajul
            </a>
            <a className="btn btn-line" href="/contact#oferta">
              Ce să trimiteți
            </a>
          </p>
        </div>
      </section>
    )
  return (
    <section className="band tone-pale" id="oferta">
      <div className="wrap offer">
        <div className="prose">
          <h2>{c.offer.title}</h2>
          <p>{joined(c.offer.text)}</p>
          <p>{joined(c.offer.photo)}</p>
        </div>
        <div className="letter">
          <p className="letter-to">
            Către: <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
          <ul>
            {c.offer.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          <p className="actions">
            <a className="btn" href={offerMail(c)}>
              Deschideți în e-mail
            </a>
            <CopyText label="Copiați textul" text={`${c.email}\n\n${offerText(c).replace(/\r/g, '')}`} />
          </p>
        </div>
      </div>
    </section>
  )
}
