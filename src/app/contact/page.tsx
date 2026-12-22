import React from 'react'
import { AgencyHours, AgencyStatus } from '@/site/Agency'
import { pageMeta } from '@/site/meta'
import { EMAIL, FACEBOOK, INSTAGRAM, MAP, OFFICIAL, PHONE, PHONE2, READ } from '@/site/nav'
import { Ext, PageHead, Section, Todo } from '@/site/parts'

export const metadata = pageMeta(
  '/contact',
  'Contact',
  'Adresa, telefoanele, e-mailul și programul Agenției de bilete ale Teatrului „Alexandru Davila” Pitești.',
)

export default function Page() {
  return (
    <>
      <PageHead title="Contact">
        <p>
          Strada Victoriei nr.&nbsp;9, Pitești, județul Argeș. <Ext href={MAP}>Vezi pe hartă</Ext>
        </p>
      </PageHead>
      <Section>
        <div className="two">
          <div>
            <h2>Agenția de bilete</h2>
            <AgencyStatus />
            <AgencyHours />
            <p className="note">Program citit pe site-{'\u2060'}ul oficial la {READ}.</p>
          </div>
          <div>
            <h2>Secretariat</h2>
            <p>
              Telefon: <a href={PHONE.href}>{PHONE.label}</a>, <a href={PHONE2.href}>{PHONE2.label}</a>
              <br />
              E-mail: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
            <p>Personalul administrativ lucrează în zilele lucrătoare, între orele 8:00 și 16:00.</p>
            <p className="buttons">
              <a className="btn" href={`mailto:${EMAIL}`}>
                Scrie un e-mail
              </a>
              <Ext className="btn ghost" href={`${OFFICIAL}/contact_bun/`}>
                Formularul de contact
              </Ext>
            </p>
          </div>
        </div>
      </Section>
      <Section title="Persoane de contact" tint>
        <div className="three">
          <div>
            <h3>Presă</h3>
            <p>
              Marian Jinga
              <br />
              <a href="mailto:pr.teatruldavila@gmail.com">pr.teatruldavila@gmail.com</a>
              <br />
              <a href={PHONE.href}>{PHONE.label}</a>
            </p>
          </div>
          <div>
            <h3>Informații de interes public</h3>
            <p>
              Marian Jinga
              <br />
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <br />
              <a href={PHONE.href}>{PHONE.label}</a>
            </p>
            <p>
              <a href="/informatii-publice#solicitare">Cum faci o solicitare</a>
            </p>
            <p className="soft">
              E-mailul de pe pagina despre solicitări. Pagina de contact a teatrului indică pr.teatruldavila@gmail.com.
            </p>
          </div>
          <div>
            <h3>Consilier de avertizare</h3>
            <p>
              Aurora Sărărescu
              <br />
              <a href="mailto:avertizor.tad@teatruldavila.ro">avertizor.tad@teatruldavila.ro</a>
              <br />
              <a href={PHONE.href}>{PHONE.label}</a>
            </p>
          </div>
        </div>
      </Section>
      <Section title="Urmărește teatrul">
        <p>
          <Ext href={FACEBOOK}>Facebook: tadpitesti</Ext>
          <br />
          <Ext href={INSTAGRAM}>Instagram: TeatrulAlexandruDavilaPitesti</Ext>
        </p>
        <p>
          La newsletter te poți abona pe <Ext href={OFFICIAL}>site-{'\u2060'}ul oficial</Ext>.
        </p>
        <Todo>indicații de parcare și de acces cu scaun rulant.</Todo>
      </Section>
    </>
  )
}
