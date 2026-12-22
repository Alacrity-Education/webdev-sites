import React from 'react'
import { Bullets, Ext, Facts, PageHead, Pic } from '@/site/components/ui'
import { partners, photo, team } from '@/site/content'
import { CIF, NAME, NAME_EN } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/en/about-us', 'About ACDB', 'Who ACDB is: vision, mission, values, team and partners.', 'en')

export default async function Page() {
  return (
    <>
      <PageHead lead="ACDB is a Romanian NGO that takes action to conserve wildlife and its habitat." title="About ACDB" />
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>What we work for</h2>
            <Bullets
              items={[
                'Healthy populations of bears, wolves, lynxes, otters and wildcats in the wild',
                'A public that understands the benefits of large carnivores',
                'Key protected areas, kept for species and for local communities',
                'Sustainable tourism based on nature, which helps to conserve it',
                'Injured or sick wild animals rescued, treated and returned to nature',
              ]}
            />
          </div>
          <div>
            <h2>In short</h2>
            <Facts
              rows={[
                ['Name', <span key="n" lang="ro">{NAME}</span>],
                ['In English', NAME_EN],
                ['Founded', '2 July 2003. The founding members have run conservation projects since 1999.'],
                ['Tax ID (CIF)', CIF],
              ]}
            />
          </div>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap split">
          <div>
            <h2>Vision</h2>
            <p>
              A world where the values of biodiversity are acknowledged and preserved, and where care for nature is an
              important part of daily life.
            </p>
          </div>
          <div>
            <h2>Mission</h2>
            <p>
              ACDB fights for the conservation of threatened species and habitats, and works with local communities for
              sustainable development based on respect for nature.
            </p>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Values</h2>
            <Bullets
              items={[
                'Passion for studying and conserving wildlife and the ecosystems it depends on',
                'Respect for the landscape and its values',
                'A scientific approach in every conservation initiative',
                'Dialogue with everyone involved, to find what is best for nature and for people',
                'Understanding the cultural, social and economic needs of local communities',
              ]}
            />
          </div>
          <Pic className="shot" lang="en" photo={await photo(45)} />
        </div>
      </section>
      <section className="band tint" id="team">
        <div className="wrap">
          <h2>ACDB team</h2>
          <ul className="people">
            {(await team()).map((m) => (
              <li key={m.name}>
                <strong>{m.name}</strong>
                <span>{m.roleEn}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="band" id="partners">
        <div className="wrap">
          <h2>Partners</h2>
          <p>Thank you to the partners and sponsors who support us or have supported us.</p>
          <ul className="names after">
            {(await partners()).map((p) => (
              <li key={p.name}>
                {p.href ? (
                  <Ext href={p.href} lang="en">
                    {p.nameEn ?? p.name}
                  </Ext>
                ) : (
                  (p.nameEn ?? p.name)
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
