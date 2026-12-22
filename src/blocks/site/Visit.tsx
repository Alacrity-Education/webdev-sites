import React from 'react'

import { getFooter } from '@/components/site/content'
import { A, Button, Missing, nb } from '@/components/site/ui'

const mail = (email: string, subject: string) => `mailto:${email}?subject=${encodeURIComponent(subject)}`

/** Address, phone and e-mail. `full` adds the reasons to write and what is not published. */
export const Visit = async ({ heading, full }: { heading?: string; full?: boolean }) => {
  const { contact: c } = await getFooter()
  return (
    <section className="section">
      <div className="wrap">
        {heading && <h2 className="heading">{heading}</h2>}
        <div className="columns">
          <div>
            <h3 className="label">Adresa</h3>
            <p>{c.address}</p>
            {full && (
              <p className="small note">
                {nb('Numărul este cel de pe pagina oficială de contact; textul G.D.P.R. scrie nr. 2.')}
              </p>
            )}
            <p>
              <A href={c.map}>Vezi pe hartă</A>
            </p>
          </div>
          <div>
            <h3 className="label">Telefon și fax</h3>
            <p>
              <a href={c.phoneHref}>{c.phone}</a>
            </p>
            <h3 className="label">E-mail</h3>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
              {full && (
                <>
                  <br />
                  <a href={`mailto:${c.email2}`}>{c.email2}</a>
                </>
              )}
            </p>
          </div>
          <div>
            <h3 className="label">Bilete</h3>
            <p>
              La multe evenimente intrarea este liberă. Pentru celelalte, rezervarea se face la numărul din
              anunțul spectacolului și este valabilă 7 zile.
            </p>
            <p>
              <A href="/evenimente#bilete">Bilete și rezervări</A>
            </p>
          </div>
        </div>
        <Missing
          text={
            full
              ? 'programul de lucru al secretariatului și al casei de bilete. În august 2026, înscrierile la un atelier s-au făcut la sediu, de luni până vineri, între 9.00 și 12.00.'
              : 'programul de lucru cu publicul.'
          }
        />
        {full && (
          <>
            <h2 className="heading heading--next">Scrie-ne direct</h2>
            <p className="buttons">
              <Button link={{ label: 'Bilete și rezervări', href: mail(c.email, 'Bilete și rezervări') }} />
              <Button link={{ label: 'Înscriere în ansambluri', href: mail(c.email, 'Înscriere în ansambluri') }} line />
              <Button link={{ label: 'Festivaluri', href: mail(c.email, 'Festivaluri') }} line />
              <Button link={{ label: 'Alt subiect', href: mail(c.email, 'Întrebare') }} line />
            </p>
            <p className="small note">
              {nb('Butoanele deschid programul tău de e-mail, cu subiectul deja completat.')}
            </p>
          </>
        )}
      </div>
    </section>
  )
}
