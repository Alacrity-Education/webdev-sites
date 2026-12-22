import React from 'react'

import { getFooter } from '@/components/site/content'
import { A, Button, Missing } from '@/components/site/ui'

const mail = (email: string, subject: string) => `mailto:${email}?subject=${encodeURIComponent(subject)}`

/** Address, phone, tickets and the map. `full` adds the reasons to write. */
export const Visit = async ({ heading, full }: { heading?: string; full?: boolean }) => {
  const { contact: c } = await getFooter()
  return (
    <section className="section" id="unde">
      <div className="wrap">
        {heading && <h2 className="heading">{heading}</h2>}
        <div className="visit">
          <div>
            <h3>Adresa</h3>
            <p>{c.address}</p>
            <h3>Telefon</h3>
            <p>
              <a href={c.phoneHref}>{c.phone}</a>
            </p>
            {full && (
              <p className="small">
                Alte numere, pe <A href="https://culturaradauti.ro/contact/">pagina oficială de contact</A>
              </p>
            )}
            <h3>E-mail</h3>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <h3>Facebook</h3>
            <p>
              <A href={c.facebook}>CulturaRadauti</A>
            </p>
          </div>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/harta.svg"
              alt="Hartă: Casa de Cultură se află pe strada Bogdan Vodă, la colțul cu străzile 22 Decembrie și Tudor Vladimirescu, vizavi de Parcul Al. Sahia."
              width="1040"
              height="560"
              loading="lazy"
            />
            <figcaption>
              <A href={c.map}>Deschide harta</A>
              <span>
                © <A href="https://www.openstreetmap.org/copyright">contribuitorii OpenStreetMap</A>
              </span>
            </figcaption>
          </figure>
        </div>
        <Missing text="programul de lucru cu publicul și programul casei de bilete. Afișul concertului din 18 decembrie 2026 anunța bilete la sediu între orele 8 și 16, fără zile." />
        {full && (
          <>
            <h2 className="heading heading--next">Scrie-ne</h2>
            <p className="buttons">
              <Button link={{ label: 'Bilete și rezervări', href: mail(c.email, 'Bilete și rezervări') }} />
              <Button link={{ label: 'Cursuri', href: mail(c.email, 'Înscriere la cursuri') }} line />
              <Button link={{ label: 'Sala de spectacole', href: mail(c.email, 'Sala de spectacole') }} line />
              <Button link={{ label: 'Alt subiect', href: mail(c.email, 'Întrebare') }} line />
            </p>
            <p className="small note">Butoanele deschid programul tău de e-mail, cu subiectul deja completat.</p>
          </>
        )}
      </div>
    </section>
  )
}
