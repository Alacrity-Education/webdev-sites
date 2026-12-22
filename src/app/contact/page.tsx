import React from 'react'
import { getPhoto } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { EMAIL, FACEBOOK, MAP, PHONE } from '@/site/nav'
import { Ext, PageHead, Section, Todo } from '@/site/parts'
import { Pic } from '@/site/Pic'

export const metadata = pageMeta(
  '/contact',
  'Contact',
  'Adresa, telefonul, e-mailul și programul agenției Teatrului „Vasilache” din Botoșani, strada Victoriei nr. 13.',
)

const Mail = ({ to }: { to: string }) => <a href={`mailto:${to}`}>{to}</a>

export default async function Contact() {
  const building = await getPhoto(40)
  return (
    <>
      <PageHead title="Contact" />
      <Section>
        <div className="split">
          <div>
            <dl className="credits big">
              <div>
                <dt>Adresa</dt>
                <dd>
                  Strada Victoriei nr. 13, 710336 Botoșani
                  <br />
                  <Ext href={MAP}>Vezi pe hartă</Ext>
                </dd>
              </div>
              <div>
                <dt>Telefon</dt>
                <dd>
                  <a href={PHONE.href}>{PHONE.label}</a>
                </dd>
              </div>
              <div>
                <dt>E-mail</dt>
                <dd>
                  <Mail to={EMAIL} />
                </dd>
              </div>
              <div>
                <dt>Agenția teatrală</dt>
                <dd>De marți până vineri, 10:30–12:30</dd>
              </div>
              <div>
                <dt>Teatrul</dt>
                <dd>Programul depinde de spectacole.</dd>
              </div>
              <div>
                <dt>Facebook</dt>
                <dd>
                  <Ext href={FACEBOOK}>Teatrul Vasilache</Ext>
                </dd>
              </div>
            </dl>
          </div>
          <div className="split-img">
            <Pic photo={building} sizes="50vw" />
          </div>
        </div>
      </Section>
      <Section title="Cui te adresezi" tint>
        <dl className="credits">
          <div>
            <dt>Manager</dt>
            <dd>
              Marius-Petru Rogojinschi, <Mail to="teatrulvasilachebotosani@gmail.com" />
            </dd>
          </div>
          <div>
            <dt>Spectacole și turnee</dt>
            <dd>
              Valentin Mintianschi, impresar artistic, <Mail to="impresar@teatrulvasilache.ro" />
            </dd>
          </div>
          <div>
            <dt>Contabilitate</dt>
            <dd>
              Nicoleta Macsim, contabil-șef, <Mail to="contabil@teatrulvasilache.ro" />
            </dd>
          </div>
          <div>
            <dt>Presă și informații publice</dt>
            <dd>
              Mariana Bucataru, secretar PR, <Mail to={EMAIL} />
            </dd>
          </div>
        </dl>
        <p>Cod fiscal: 8613930. Persoanele desemnate prin lege sunt în <a href="/buletin-informativ">buletinul informativ</a>.</p>
        <Todo>programul de audiențe al managerului.</Todo>
      </Section>
      <Section title="Parteneri media">
        <p>
          Știri Botoșani, Ziare Botoșani, Dorohoi News, Tele M Botoșani, Botoșani Necenzurat, Gazeta de
          Botoșani, Botoșani News, Monitorul de Botoșani, Itsy Bitsy, Actualitatea Botoșăneană, Reporterul,
          Radio Fix, Banul Botoșănean, Calendarul copiilor, Viva FM Botoșani, Info BT, Botoșăneanul,
          Botoșani Exclusiv, Botoșani 24, Botoșani Actualități, La Strada, Techfun, Dimi și InfoCons.
        </p>
      </Section>
    </>
  )
}
