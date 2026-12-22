import React from 'react'
import { Address, MapLink, Missing, Out, Tel } from '@/components/Bits'
import { company, pages } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Contact | Denafel, stație ITP și tahografe, Slatina',
  'Denafel, Str. Constructorului nr. 3, Slatina, jud. Olt. Telefon 0728 072 840, e-mail contact@denafel.ro.',
)

export default function Contact() {
  return (
    <>
      <div className="wrap head">
        <h1>Contact</h1>
        <Tel className="big" />
        <p>Sunați la acest număr pentru ITP, tahografe și reglat direcții.</p>
      </div>

      <section className="wrap two block">
        <div id="adresa">
          <h2>Adresa</h2>
          <p>{company.legal}</p>
          <Address />
          <p>
            <MapLink />
          </p>
          <Missing>
            punctul exact pe hartă. Adresa scrisă de firmă este Str. Constructorului <span className="nb">nr. 3</span>, dar harta de pe{' '}
            <Out href={pages.contact}>pagina ei de contact</Out> arată Bulevardul Constructorilor. Dacă nu găsiți locul, sunați.
          </Missing>
        </div>
        <div>
          <h2>Scrieți-⁠ne</h2>
          <dl className="contact">
            <dt>E-⁠mail</dt>
            {company.emails.map((e) => (
              <dd key={e}>
                <a href={`mailto:${e}`}>{e}</a>
              </dd>
            ))}
            <dt>Fax</dt>
            <dd className="nb">{company.fax.show}</dd>
            <dt>Mesaj online</dt>
            <dd>
              <Out href={pages.contact}>Formularul de pe site-⁠ul firmei</Out>
            </dd>
            <dt>Facebook</dt>
            <dd>
              <Out href={company.facebook}>Pagina firmei</Out>
            </dd>
          </dl>
          <h2>Program</h2>
          <Missing>programul de lucru. Sunați înainte să veniți.</Missing>
        </div>
      </section>
    </>
  )
}
