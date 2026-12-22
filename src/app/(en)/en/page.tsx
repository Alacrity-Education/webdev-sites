import type { Metadata } from 'next'
import React from 'react'
import { directions, Phones } from '@/blocks/Visit'
import { Scanner } from '@/components/Scanner'
import { getDoctors, getLab, getServices } from '@/data/site'
import { SITE_NAME } from '@/utilities/siteMetadata'
import { tel } from '@/utilities/phone'
import { ENGLISH_ADDRESS } from '../nav'

const OFFICIAL = 'https://www.camen.ro/en'
const title = 'Medical imaging and consultations in Craiova'
const description = 'Centrul Medical Camen, Craiova, Romania: CT, ultrasound, dental X-ray, endoscopy and medical specialties. Monday to Friday 8:00–20:00.'

export const metadata: Metadata = {
  title: `${title} | ${SITE_NAME}`,
  description,
  alternates: { canonical: '/en' },
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_GB', title, description, url: '/en', images: ['/og.png'] },
}

/** Ids in content/globals/services.json, with the names on the official English pages. */
const SPECIALTIES: Record<string, string> = {
  'medicina-interna': 'Internal medicine',
  'chirurgie-generala': 'General surgery',
  dermatologie: 'Dermatology',
  endocrinologie: 'Endocrinology',
  diabet: 'Diabetes and nutrition disorders',
  gastroenterologie: 'Gastroenterology',
  'medicina-muncii': 'Occupational medicine',
  'medicina-de-familie': 'Family medicine',
  neurologie: 'Neurology',
  orl: 'Otolaryngology (ENT)',
  oftalmologie: 'Ophthalmology',
  ginecologie: 'Obstetrics and gynecology',
  pediatrie: 'Pediatrics',
  psihiatrie: 'Psychiatry',
  psihologie: 'Psychological counselling',
  urologie: 'Urology',
  fizioterapie: 'Physiotherapy',
  dentara: 'Stomatology',
  'chirurgie-orala': 'Oral and maxillofacial surgery',
}

const Ext: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({ href, className, children }) => (
  <a className={className} href={href}>
    {children}
    <span aria-hidden="true" className="ext">
      {'⁠ ↗'}
    </span>
    <span className="sr"> (on another website)</span>
  </a>
)

export default async function English() {
  const [lab, { groups }, { items: doctors }] = await Promise.all([getLab(), getServices(), getDoctors()])
  const services = groups.flatMap((g) => g.items)
  const names = (id: string) =>
    services
      .find((s) => s.id === id)!
      .doctors.map((d) => doctors.find((x) => x.id === d)!.name)
      .join(', ')
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>{title}</h1>
            <p className="lead">Centrul Medical Camen: CT, ultrasound, dental X-{'\u2060'}ray, endoscopy and medical specialists.</p>
            <p className="actions">
              <a className="btn" href={tel(lab.contact.phone)}>
                Call {lab.contact.phone}
              </a>
              <Ext className="btn btn-line" href={lab.booking}>
                Book online
              </Ext>
            </p>
          </div>
          <Scanner />
        </div>
      </section>
      <section className="band" id="ct">
        <div className="wrap split">
          <div className="stack">
            <h2>Computed tomography (CT)</h2>
            <p>The centre announces a new Philips CT-{'\u2060'}5300 scanner.</p>
            <p>Examinations may be performed with or without contrast agents, depending on medical indications. The start date and prices are not published: please call first.</p>
            <p>
              <Ext href={`${OFFICIAL}/services/computed-tomography`}>Official page</Ext>
            </p>
          </div>
          <ul className="rows rows-one">
            <li>Head: brain and cranial structures</li>
            <li>Heart and thorax, depending on available protocols</li>
            <li>Chest: lungs and airways</li>
            <li>Abdomen and pelvis</li>
            <li>Spine, joints and bones</li>
          </ul>
        </div>
      </section>
      <section className="band pale" id="imaging">
        <div className="wrap">
          <div className="section-head stack">
            <h2>Ultrasound, X-{'\u2060'}ray and endoscopy</h2>
          </div>
          <dl className="facts">
            <div>
              <dt>Ultrasound</dt>
              <dd>
                2D, 3D and 4D: abdominal, cardiac with colour Doppler, vascular, endocrine, breast, ocular, genital; elastography.{' '}
                <Ext href={`${OFFICIAL}/services/echography`}>Official page</Ext>
              </dd>
            </div>
            <div>
              <dt>Dental radiology</dt>
              <dd>
                Panoramic X-{'\u2060'}ray, maxillary sinus, temporomandibular joint, CBCT. <Ext href={`${OFFICIAL}/services/dental-radiology`}>Official page</Ext>
              </dd>
            </div>
            <div>
              <dt>Endoscopy</dt>
              <dd>Gastroscopy and colonoscopy; both can be done under anaesthesia, with an intensive care specialist present.</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="band" id="specialties">
        <div className="wrap">
          <div className="section-head stack">
            <h2>Medical specialties</h2>
            <p>
              Consulting hours are on the <a href="/medici">list of doctors, in Romanian</a>.
            </p>
          </div>
          <dl className="facts">
            {Object.entries(SPECIALTIES).map(([id, name]) => (
              <div key={id}>
                <dt>{name}</dt>
                <dd>{names(id)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="band pale" id="contact">
        <div className="wrap">
          <div className="section-head stack">
            <h2>Contact and opening hours</h2>
          </div>
          <dl className="facts">
            <div>
              <dt>Opening hours</dt>
              <dd>Monday to Friday 8:00–20:00, by appointment. Weekend and holiday hours are not published: please call first.</dd>
            </div>
            <div>
              <dt>Telephone</dt>
              <dd className="big">
                <Phones lab={lab} />
              </dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${lab.contact.email}`}>{lab.contact.email}</a>
              </dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>
                {ENGLISH_ADDRESS.join(', ')}. <Ext href={directions(lab)}>Directions</Ext>
              </dd>
            </div>
            <div>
              <dt>Laboratory results</dt>
              <dd>
                <Ext href={lab.results}>Online results service</Ext>
              </dd>
            </div>
          </dl>
          <p className="source">
            From the official <Ext href={`${OFFICIAL}/servicii`}>English pages</Ext> and the more recent Romanian ones, read on 22 December 2026.
          </p>
        </div>
      </section>
    </>
  )
}
