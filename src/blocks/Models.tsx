import React from 'react'
import { joined, Md } from '@/components/Md'
import { ModelTable } from '@/components/ModelTable'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Catalog, Model } from '@/types'
import { nb, wheels } from '@/utilities/models'
import { Section } from './Section'

/** Stands above every table: the figures come from a dated catalogue. */
export const DataNote: React.FC = () => (
  <p className="data-note">
    Producătorul poate modifica detaliile tehnice. Confirmați modelul, codul și dimensiunile înainte de comandă.
  </p>
)

const Card: React.FC<{ models: Model[]; card: Catalog['domains'][number]['cards'][number] }> = ({ models, card }) => (
  <li>
    <Picture media={card.image} />
    <div>
      <h3>{card.name ?? models[0]!.name}</h3>
      <p className="code">{models.map((m) => nb(m.code)).join(' și ')}</p>
      {card.text && (
        <p>
          <Md>{card.text}</Md>
        </p>
      )}
      <dl>
        <div>
          <dt>Sarcină</dt>
          <dd>{nb(`${models[0]!.load} kg`)}</dd>
        </div>
        <div>
          <dt>Roți</dt>
          <dd>{wheels(models[0]!)}</dd>
        </div>
      </dl>
    </div>
  </li>
)

/** One domain of the catalogue: photos, technical data, details in use and accessories. */
export async function Models({ domain }: { domain: string }) {
  const catalog = await getGlobal<Catalog>('catalog')
  const d = catalog.domains.find((x) => x.letter === domain)
  if (!d) throw new Error(`content/globals/catalog.json: no domain "${domain}"`)
  const own = catalog.models.filter((m) => m.domains.includes(domain.toLowerCase()))
  const byCode = (code: string) => {
    const m = own.find((x) => x.code === code)
    if (!m) throw new Error(`content/globals/catalog.json: domain ${domain} has no model "${code}"`)
    return m
  }
  return (
    <>
      <Section title="Modele">
        <ul className="models">
          {d.cards.map((c) => (
            <Card card={c} key={c.codes[0]} models={c.codes.map(byCode)} />
          ))}
          {d.extra && (
            <li>
              <Picture media={d.extra.image} />
              <div>
                <h3>{d.extra.name}</h3>
                <p>{d.extra.text}</p>
                <dl>
                  {d.extra.rows.map(([k, v]) => (
                    <div key={k}>
                      <dt>{joined(k)}</dt>
                      <dd>{joined(v)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          )}
        </ul>
      </Section>
      <Section title="Date tehnice (catalog 2007)" tone="pale">
        <DataNote />
        <ModelTable caption={`Date tehnice: ${d.name}`} models={own} />
      </Section>
      <Section title={d.scenesTitle ?? (d.accessories ? 'Detalii și accesorii' : 'Detalii')}>
        <ul className="scenes">
          {d.scenes.map((s) => (
            <li key={s.text}>
              <span className="scene-photo">
                <Picture focus={s.focus} media={s.image} />
              </span>
              <p>
                <Md>{s.text}</Md>
              </p>
            </li>
          ))}
        </ul>
        {d.accessories && (
          <ul className="bullets">
            {d.accessories.map((a) => (
              <li key={a}>
                <Md>{a}</Md>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </>
  )
}
