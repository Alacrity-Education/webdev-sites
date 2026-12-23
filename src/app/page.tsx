import React from 'react'
import { ClassTable } from '@/components/ClassTable'
import { Offer } from '@/components/Offer'
import { Picture } from '@/components/Picture'
import { Suit } from '@/components/Suit'
import { getContact, getGroups } from '@/data/site'
import type { Group, Media } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'

const photo = (g: Group, product: string): Media => g.sections.flatMap((s) => s.products).find((p) => p.id === product)!.photos![0]!.image
/** One picture for each large group; the writing group has none. */
const COVER: Record<string, string> = { imbracaminte: 'uc-1055', curatenie: 'vk-mop', mobilier: 'starsys' }

export default async function Home() {
  const [groups, c] = await Promise.all([getGroups(), getContact()])
  return (
    <>
      <div className="hero">
        <div className="hero-text">
          <h1>Echipamente pentru camere curate</h1>
          <p className="lead">LUSOR furnizează îmbrăcăminte, articole pentru curățenie, mobilier și articole pentru scris, pentru încăperi cu atmosferă controlată.</p>
          <p className="actions">
            <a className="btn" href="#clase">
              Alegeți după clasă
            </a>
            <a className="btn btn-line" href="/contact">
              Cereți o ofertă
            </a>
          </p>
        </div>
        <Suit />
      </div>

      <section className="section wrap" id="clase">
        <h2>Alegeți după clasa camerei curate</h2>
        <p className="section-text">
          Catalog din {c.catalog}. Sunați înainte la <a href={c.phone.href}>{c.phone.label}</a> pentru modelele disponibile.
        </p>
        <ClassTable groups={groups} label="Articole pe clase de curățenie" />
      </section>

      <Offer />

      <section className="section wrap" id="produse">
        <h2>Ce găsiți la LUSOR</h2>
        <div className="groups">
          {groups.map((g) => (
            <div className="group" key={g.slug}>
              <h3>
                <a href={`/${g.slug}`}>{g.title}</a>
              </h3>
              {COVER[g.slug] && <Picture media={photo(g, COVER[g.slug]!)} sizes="20rem" />}
              <ul>
                {g.sections
                  .filter((s) => !s.kind)
                  .map((s) => (
                    <li key={s.id}>
                      <a href={`/${g.slug}#${s.id}`}>{s.title}</a>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section wrap about" id="camera-curata">
        <div>
          <h2>Ce este o cameră curată</h2>
          <p>O încăpere cu atmosferă controlată, care se poate încadra într-una dintre clasele de curățenie. Camerele curate se întâlnesc mai ales în industria farmaceutică, cosmetică, electronică, alimentară, constructoare de mașini și în spitale.</p>
        </div>
        <div>
          <h2>Certificate de calitate</h2>
          <p>Produsele LUSOR sunt însoțite de certificate de calitate, care atestă testarea lor în conformitate cu normele internaționale. Cereți certificatul odată cu oferta.</p>
        </div>
      </section>
    </>
  )
}

export const metadata = pageMetadata('/', 'LUSOR | Echipamente pentru camere curate', 'Îmbrăcăminte, articole pentru curățenie, mobilier și articole pentru scris pentru camere curate, pe clase de curățenie. Telefon 0744 477 380.')
