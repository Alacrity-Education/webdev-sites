import React from 'react'
import { getContact, getModels } from '@/data/site'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined } from './Md'
import { Picker } from './Picker'

/** The top of a page. On the front page: title, choice of a pergola and its picture. */
export async function Hero({ hero }: { hero: HeroData }) {
  const contact = await getContact()
  const head = (
    <>
      <h1>{hero.title}</h1>
      {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
    </>
  )
  if (hero.picker)
    return (
      <div className="hero-home">
        <Picker contact={contact} models={(await getModels()).filter((m) => m.kind === 'pergola')} start={4}>
          {head}
        </Picker>
      </div>
    )
  return (
    <div className="wrap hero">
      {head}
      {hero.contact && (
        <dl className="direct">
          <div>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </dd>
          </div>
          <div>
            <dt>Web</dt>
            <dd>
              <A href={contact.web}>www.pergole-aluminiu.ro</A>
            </dd>
          </div>
        </dl>
      )}
      {hero.jump && (
        <nav aria-label="Pe această pagină" className="jump">
          {hero.jump.map((j) => (
            <a href={j.href} key={j.href}>
              {j.label}
            </a>
          ))}
        </nav>
      )}
      <Buttons actions={hero.actions} />
    </div>
  )
}
