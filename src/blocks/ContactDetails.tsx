import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Contact, Media } from '@/types'

/** Address, phone, e-mail and registration, beside one photo. */
export const ContactDetails: React.FC<{ title: string; image: Media; hours: string }> = async ({ title, image, hours }) => {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="band">
      <div className="wrap split">
        <div className="prose">
          <h2>{title}</h2>
          <dl className="facts">
            <div>
              <dt>Telefon/fax</dt>
              <dd>
                <a href={c.phone.href}>{c.phone.label}</a>
              </dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                {c.emails.map((e) => (
                  <a href={`mailto:${e}`} key={e}>
                    {e}
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt>Adresă</dt>
              <dd>
                <address>
                  {c.address.map((l) => (
                    <span key={l}>{joined(l)}</span>
                  ))}
                </address>
                <A href={c.map}>Vedeți locul pe hartă</A>
              </dd>
            </div>
            <div>
              <dt>Program</dt>
              <dd>
                <span className="placeholder">{hours}</span>
              </dd>
            </div>
            <div>
              <dt>Firma</dt>
              <dd>
                {[c.name, ...c.registration].map((l) => (
                  <span key={l}>{joined(l)}</span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
        <figure>
          <Picture media={image} />
        </figure>
      </div>
    </section>
  )
}
