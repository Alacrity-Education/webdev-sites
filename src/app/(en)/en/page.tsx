import React from 'react'
import { CurrentProjects } from '@/site/components/CurrentProjects'
import { Hero } from '@/site/components/Hero'
import { Card, Pic } from '@/site/components/ui'
import { photo, species } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/en',
  'Action for wildlife',
  'ACDB protects bears, wolves, lynxes and other wild species in Romania and cares for injured animals at its Wildlife Rehabilitation Centre in Petrești, Vrancea.',
  'en',
)

export default async function Home() {
  const all = await species()
  const pick = ['lupul', 'rasul', 'ursul', 'vidra'].map((k) => all.find((s) => s.slug.startsWith(k))!)
  return (
    <>
      <Hero lang="en" photo={await photo(1)} title="Action for wildlife">
        <p>
          We protect bears, wolves, lynxes and the places where they live. Since 2007 we have cared for injured animals
          at our Centre in Petrești, near Focșani, and returned them to the wild.
        </p>
        <p className="actions">
          <a className="btn btn-lime" href="/en/animal-in-difficulty">
            I found an injured animal
          </a>
          <a className="btn btn-ghost" href="/en/what-we-do">
            What we do
          </a>
        </p>
      </Hero>
      <section className="band">
        <div className="wrap split">
          <Pic className="shot" lang="en" photo={await photo(51)} />
          <div>
            <h2>Wildlife Rehabilitation Centre</h2>
            <p>
              Many wild animals are injured because of human activity. Some of them reach us in Petrești, where vets,
              biologists and volunteers treat them and release them once they are ready.
            </p>
            <p className="actions">
              <a className="btn" href="/en/rehabilitation-centre">
                About the Centre
              </a>
              <a className="btn btn-line" href="/en/rehabilitation-centre#success-stories">
                Success stories
              </a>
            </p>
          </div>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap">
          <h2>Key species</h2>
          <ul className="cards four">
            {pick.map((s) => (
              <Card
                href={`/en/key-species#${s.slug}`}
                key={s.slug}
                lang="en"
                photo={s.photo}
                sub={<i>{s.latin}</i>}
                title={s.en.name}
              />
            ))}
          </ul>
          <p className="more">
            <a href="/en/key-species">All {all.length} species</a>
          </p>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2>Projects under way</h2>
          <CurrentProjects lang="en" />
          <p className="more">
            <a href="/en/projects">All projects</a>
            <a href="/en/protected-areas">Protected areas where we work</a>
          </p>
        </div>
      </section>
      <section className="give">
        <div className="wrap">
          <h2>Help an animal go home</h2>
          <ul className="ways">
            <li>
              <h3>Donate</h3>
              <p>By card, by bank transfer or 1 euro a month.</p>
              <a href="/en/get-involved#card">Choose how to give</a>
            </li>
            <li>
              <h3>Donate food</h3>
              <p>Cereals, pellets, fruit, alfalfa or hay for the animals at the Centre.</p>
              <a href="/en/rehabilitation-centre#donate-food">What the Centre needs</a>
            </li>
            <li>
              <h3>Volunteer</h3>
              <p>At the Centre, in the field or in communication.</p>
              <a href="/en/get-involved#volunteering">How to apply</a>
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}
