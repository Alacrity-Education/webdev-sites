import React from 'react'
import { PageHead, Pic } from '@/site/components/ui'
import { photo } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/en/what-we-do', 'What we do', 'ACDB works on carnivores, protected areas, wildlife rehabilitation, farmland, ecotourism and education.', 'en')

const WORK: { title: string; photo: number; text: string; link: [string, string] }[] = [
  { title: 'Conservation of carnivores', photo: 28, text: 'We work for healthy carnivore populations in the wild. We gather and analyse data on their state, promote ways for people and carnivores to live side by side, and explain their role in ecosystems.', link: ['Key species', '/en/key-species'] },
  { title: 'Preservation of protected areas', photo: 14, text: 'We work in protected areas that matter to species and to local communities. They are the best tool for protecting the biological resources that people nearby depend on too.', link: ['Protected areas', '/en/protected-areas'] },
  { title: 'Wildlife rehabilitation', photo: 57, text: 'ACDB founded the Wildlife Rehabilitation Centre in 2007, near Focșani. Animals in difficulty are sheltered, treated and then released in their natural environment.', link: ['About the Centre', '/en/rehabilitation-centre'] },
  { title: 'Biodiversity on farmland', photo: 23, text: 'We need farming and healthy food, and the best sign of healthy food is the wildlife living on the land where it grows.', link: ['Biodiversity and agriculture', '/en/projects#biodiversitatea-si-agricultura'] },
  { title: 'Ecotourism', photo: 12, text: 'We support communities in the Carpathians by promoting responsible tourism, based on nature, that helps to conserve it.', link: ['Wild Carpathia Adventure', '/en/projects#wild-carpathia-adventure'] },
  { title: 'Education and awareness', photo: 26, text: 'Our education work aims to build attitudes and habits that are good for nature, in local communities and among the wider public.', link: ['Get involved', '/en/get-involved'] },
]

export default async function Page() {
  const items = await Promise.all(WORK.map(async (w) => ({ ...w, pic: await photo(w.photo) })))
  return (
    <>
      <PageHead lead="We work in six areas, from monitoring large carnivores to education." title="What we do">
        <p className="actions">
          <a className="btn" href="/en/projects">
            See the projects
          </a>
        </p>
      </PageHead>
      <div className="band">
        <div className="wrap stack">
          {items.map((w) => (
            <section className="split" key={w.title}>
              <Pic className="shot" lang="en" photo={w.pic} sizes="(min-width: 900px) 36rem, 100vw" />
              <div>
                <h2>{w.title}</h2>
                <p>{w.text}</p>
                <p className="more">
                  <a href={w.link[1]}>{w.link[0]}</a>
                </p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
