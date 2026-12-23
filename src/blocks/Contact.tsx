import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getFirm } from '@/data/site'
import type { Media } from '@/types'
import { data } from '@/data'
import { tel } from '@/utilities/phone'
import { Section } from './Section'

/** Everything the contact page and the 2022 banner of the official site publish. The two main numbers are in the band above. */
export const Contact = async () => {
  const [{ contact, address, official, checked, company, map, hours }, photo] = await Promise.all([getFirm(), data.findByID({ collection: 'media', id: 2 })])
  return (
    <>
      <Section missing="programul dispeceratului în afara orelor publicate și datele firmei (CUI, registrul comerțului).">
        <div className="contact">
          <dl className="facts">
            <div>
              <dt>Adresă</dt>
              <dd>
                {company}
                <br />
                {address.street.replace('nr. ', 'nr. ')}, {address.town}
                <br />
                <A href={map}>Deschideți harta</A>
              </dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <br />
                <a href={`mailto:${contact.email2}`}>{contact.email2}</a>
                <p className="note">
                  Antetul site-ului mai dă <a href={`mailto:${contact.tulcea}`}>{contact.tulcea}</a> și <a href={`mailto:${contact.alexandria}`}>{contact.alexandria}</a>, fără o adresă poștală în aceste orașe.
                </p>
              </dd>
            </div>
            <div>
              <dt>Program</dt>
              <dd>Pagina de contact a firmei dă aceste ore pentru telefoane: {joined(hours)}. Pagina este actualizată în august 2022 și nu spune dacă dispeceratul răspunde și în afara lor.</dd>
            </div>
            <div>
              <dt>Alt număr</dt>
              <dd>
                <a href={tel(contact.sign)}>{contact.sign}</a>, scris pe panoul sediului și pe ambulanțe în fotografiile din 2022. Nu apare pe pagina de contact.
              </dd>
            </div>
            <div>
              <dt>Mesaj scris</dt>
              <dd>
                <A href={official.contact}>Formularul de pe site-ul firmei</A>
              </dd>
            </div>
            <div>
              <dt>Facebook</dt>
              <dd>
                <A href={official.facebook}>MultiActiveService</A>
              </dd>
            </div>
          </dl>
          <figure>
            <Picture media={photo as Media} sizes="(min-width: 62rem) 34rem, 100vw" />
            <figcaption>{(photo as Media).caption}</figcaption>
          </figure>
        </div>
        <p className="source">
          Date de pe <A href={official.contact}>pagina de contact</A> și din antetul site-ului firmei, citite la {checked}.
        </p>
      </Section>
    </>
  )
}
