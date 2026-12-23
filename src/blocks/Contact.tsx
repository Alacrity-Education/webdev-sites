import React from 'react'
import { A } from '@/components/Md'
import { getCompany } from '@/data/site'
import { tel } from '@/utilities/siteMetadata'
import { Section } from './Section'

/** The green strip at the end of a page: how to ask for an offer. */
export async function Ask() {
  const c = await getCompany()
  return (
    <section className="ask">
      <div className="wrap">
        <div>
          <h2>Ask for an offer</h2>
          <p>Call us or write to us about what you need made or restored.</p>
        </div>
        <p className="ask-lines">
          <a className="ask-phone" href={tel(c.mobile)}>
            {c.mobile}
          </a>
          <a href={`mailto:${c.email}`}>{c.email}</a>
        </p>
      </div>
    </section>
  )
}

export async function Contact() {
  const c = await getCompany()
  return (
    <>
      <Section>
        <div className="contact">
          <div>
            <h2>Call or write</h2>
            <dl className="rows">
              <div>
                <dt>Mobile</dt>
                <dd>
                  <a className="big" href={tel(c.mobile)}>
                    {c.mobile}
                  </a>
                  <br />
                  {c.mobileName}
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  <a className="big" href={tel(c.phone)}>
                    {c.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt>E-mail</dt>
                <dd>
                  <a href={`mailto:${c.email}`}>{c.email}</a>
                </dd>
              </div>
              <div>
                <dt>Fax</dt>
                <dd className="nowrap">{c.fax}</dd>
              </div>
              <div>
                <dt>Form</dt>
                <dd>
                  <A href={c.form}>Request form on mobiromantik.ro</A>
                </dd>
              </div>
              <div>
                <dt>Facebook</dt>
                <dd>
                  <A href={c.facebook}>Mobi Romantik</A>
                </dd>
              </div>
            </dl>
          </div>
          <div>
            <h2>Find us</h2>
            <dl className="rows">
              <div>
                <dt>Address</dt>
                <dd>
                  <address>
                    {c.address.map((l) => (
                      <span key={l}>{l}</span>
                    ))}
                  </address>
                  <A href={c.map}>Search for the address in Google Maps</A>
                </dd>
              </div>
              <div>
                <dt>Opening hours</dt>
                <dd>
                  <span className="placeholder">To be added by the company</span>
                  <br />
                  Please call before you come.
                </dd>
              </div>
              <div>
                <dt>Company</dt>
                <dd>{c.name}</dd>
              </div>
              <div>
                <dt>Trade register</dt>
                <dd className="nowrap">{c.register}</dd>
              </div>
              <div>
                <dt>Tax ID (CIF)</dt>
                <dd className="nowrap">{c.taxId}</dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>
    </>
  )
}
