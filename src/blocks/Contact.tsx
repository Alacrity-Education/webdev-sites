import React from 'react'
import { A } from '@/components/Md'
import { getCompany } from '@/data/site'
import { tel } from '@/utilities/siteMetadata'
import { Section } from './Section'

/** The red strip at the end of a page: how to ask for an offer. */
export async function Ask() {
  const c = await getCompany()
  return (
    <section className="ask">
      <div className="wrap">
        <div>
          <h2>Cereți o ofertă</h2>
          <p>Sunați sau scrieți prin formularul de pe site-ul firmei.</p>
        </div>
        <a className="ask-phone" href={tel(c.phone)}>
          {c.phone}
        </a>
        <A className="btn btn-white" href={c.form}>
          Formular de contact
        </A>
      </div>
    </section>
  )
}

export async function Contact() {
  const c = await getCompany()
  return (
    <>
      <Section>
        <div className="split split-top contact">
          <div>
            <h2 className="ruled">Detalii contact</h2>
            <dl className="rows">
              <div>
                <dt>Telefon</dt>
                <dd>
                  <a className="big-phone" href={tel(c.phone)}>
                    {c.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Fax</dt>
                <dd className="nowrap">{c.fax}</dd>
              </div>
              <div>
                <dt>Adresă</dt>
                <dd>
                  <address>
                    {c.address.map((l) => (
                      <span key={l}>{l}</span>
                    ))}
                  </address>
                </dd>
              </div>
              {c.missing.map((m) => (
                <div key={m}>
                  <dt>{m}</dt>
                  <dd>
                    <span className="placeholder">De completat de firmă</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="ruled">Cum cereți o ofertă</h2>
            <div className="stack">
              <p>
                <strong>Prin telefon.</strong> Sunați la <span className="nowrap">{c.phone}</span>. Programul nu este publicat, așa că telefonați
                și înainte de o vizită.
              </p>
              <p>
                <strong>În scris.</strong> Formularul de pe site-ul firmei cere numele, adresa de e-mail, subiectul și mesajul. Numărul de telefon
                este opțional.
              </p>
              <p>
                <strong>Prin fax.</strong> Numărul este <span className="nowrap">{c.fax}</span>.
              </p>
              <p className="actions">
                <A className="btn" href={c.form}>
                  Formular de contact
                </A>
              </p>
            </div>
          </div>
        </div>
        <p className="source">
          Datele sunt de pe <A href={c.source}>pagina de contact a firmei</A>, citită la {c.checked}.
        </p>
      </Section>
      <Section title="Localizare">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="Hartă: Mobimex 94 pe Șoseaua Chitilei, la numărul 125, lângă Strada Nuvelei" className="map" height={480} loading="lazy" src="/harta-chitilei-125.svg" width={1216} />
        <p className="map-foot">
          <A href={c.map}>Deschideți punctul în Google Maps</A>
          <span>
            Date hartă: © contribuitorii <A href="https://www.openstreetmap.org/copyright">OpenStreetMap</A>
          </span>
        </p>
      </Section>
    </>
  )
}
