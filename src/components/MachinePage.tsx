import React from 'react'
import { Machines } from '@/blocks/Machines'
import { groupHref } from '@/data/site'
import type { Machine, MachineGroup } from '@/types'
import { minimum } from '@/utilities/cups'
import { Crumbs } from './Crumbs'
import { FactList } from './FactList'
import { A, joined, Paragraphs } from './Md'
import { OrderButtons } from './OrderButtons'
import { Picture } from './Picture'

/** One machine: photo, consumption, order, then the published technical data. */
export const MachinePage: React.FC<{ machine: Machine; group: MachineGroup }> = ({ machine: m, group }) => (
  <>
    <section className="band product">
      <div className="wrap product-grid">
        <Picture media={m.image} priority />
        <div className="prose">
          <Crumbs items={[{ label: group.title, href: groupHref(group) }]} />
          <h1>{m.name}</h1>
          <p className="lead">{joined(m.short)}</p>
          {m.min ? (
            <p className="terms">
              <strong>În comodat {minimum(m.min)}</strong>
              {m.people && <span>Recomandat pentru birouri de {joined(m.people)}</span>}
              <span>Confirmați condițiile la telefon.</span>
              <A href="/servicii#comodat">Ce înseamnă comodat</A>
            </p>
          ) : (
            <p className="terms">
              <strong>Inclus în Pachetul HOME</strong>
              <A href="/pentru-acasa">Prețul și condițiile abonamentului</A>
            </p>
          )}
          <OrderButtons subject={`Comandă: ${m.name}`} />
        </div>
      </div>
    </section>
    <section className="band tone-pale">
      <div className="wrap stack">
        <div className="section-head">
          <h2>Descriere</h2>
          <Paragraphs text={m.text} />
          {m.video && (
            <p>
              <A href={m.video.href}>{m.video.label}</A>
            </p>
          )}
          <p>
            Cafeaua potrivită: <A href={group.supply.href}>{group.supply.label}</A>
          </p>
        </div>
      </div>
    </section>
    <section className="band">
      <div className="wrap stack">
        {m.specs.length > 0 && (
          <>
            <h2>Date tehnice</h2>
            <FactList items={m.specs} />
          </>
        )}
        <div className="features">
          {m.features.map((f) => (
            <div key={f.title}>
              <h3>{f.title}</h3>
              <ul className="bullets">
                {f.items.map((i) => (
                  <li key={i}>{joined(i)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
    <Machines except={m.slug} group={m.group} title="Alte modele" tone="pale" />
  </>
)
