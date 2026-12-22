import { Ext, PageHead, Pic, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { DIRECTIONS, EMAIL, FACEBOOK, FAX, PHONE, USEFUL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/contact',
  'Contact',
  'Adresa, telefonul și e-mailul Centrului Cultural „Drăgan Muntean” Deva: Piața Victoriei nr. 7, 0354 408 907.',
)

export default async function Contact() {
  const p = await photo(2)
  return (
    <>
      <PageHead title="Contact" />
      <section className="band">
        <div className="wrap split top">
          <div>
            <dl className="facts big">
              <dt>Telefon</dt>
              <dd>
                <a href={PHONE.href}>{PHONE.label}</a>
              </dd>
              <dt>E-mail</dt>
              <dd>
                <a className="break" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
              </dd>
              <dt>Adresă</dt>
              <dd>
                Piața Victoriei nr. 7, 330085 Deva, județul Hunedoara
                <br />
                <Ext href={DIRECTIONS}>Vezi pe hartă</Ext>
              </dd>
              <dt>Program</dt>
              <dd>
                <Todo>programul secretariatului și al casei de bilete</Todo>
              </dd>
              <dt>Fax</dt>
              <dd>{FAX}</dd>
              <dt>Facebook</dt>
              <dd>
                <Ext href={FACEBOOK}>Centrul Cultural Drăgan Muntean Deva</Ext>
              </dd>
            </dl>
          </div>
          <figure>
            <Pic className="shot" eager photo={p} sizes="(min-width: 900px) 560px, 92vw" />
            <figcaption>Clădirea din Piața Victoriei, văzută dinspre fântână.</figcaption>
          </figure>
        </div>
      </section>
      <section className="band tint" id="legaturi-utile">
        <div className="wrap">
          <h2>Legături utile</h2>
          <ul className="rows two">
            {USEFUL.map(([label, href]) => (
              <li key={href}>
                <Ext href={href}>{label}</Ext>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
