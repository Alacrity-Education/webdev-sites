import React from 'react'
import { Showroom } from '@/blocks/Showroom'
import { Section } from '@/blocks/Section'
import { getCompany, getModels } from '@/data/site'
import type { Model } from '@/types'
import { askHref, tel } from '@/utilities/siteMetadata'
import { A, joined } from './Md'
import { ModelCard } from './ModelCard'
import { Photos } from './Photos'

const STONE = { granit: 'Monumente funerare granit', marmura: 'Monumente funerare marmură' }

export async function ModelPage({ model }: { model: Model }) {
  const [c, all] = await Promise.all([getCompany(), getModels()])
  // The next four in the catalogue, starting again from the top.
  const at = all.findIndex((m) => m.slug === model.slug)
  const others = [...all.slice(at + 1), ...all.slice(0, at)]
  const next = [...others.filter((m) => m.stone === model.stone), ...others.filter((m) => m.stone !== model.stone)].slice(0, 4)
  return (
    <>
      <div className="wrap model">
        <div className="model-text">
          <p className="crumb">
            <A href={`/produse/${model.stone}`}>{STONE[model.stone]}</A>
          </p>
          <h1>{joined(model.name)}</h1>
          <p>{joined(model.text)}</p>
          <p className="actions">
            <a className="btn" href={askHref(c.email, model.name)}>
              Cereți prețul prin e-mail
            </a>
            <a className="btn btn-line" href={tel(c.phone)}>
              Sunați: {c.phone}
            </a>
          </p>
          <p className="small">Montăm oriunde în țară. Lucrările finalizate au garanție de 10 ani. Numele de pe pietre sunt estompate.</p>
        </div>
        <Photos images={model.photos} lead />
      </div>
      <Section title="Vedeți și alte modele">
        <ul className="cards">
          {next.map((m) => (
            <ModelCard key={m.slug} model={m} />
          ))}
        </ul>
      </Section>
      <Showroom />
    </>
  )
}
