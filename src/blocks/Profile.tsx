import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import { Placeholder } from './Placeholder'

type Props = {
  id: string
  name: string
  role?: string
  motto?: { text: string; by: string }
  text?: string[]
  source: string
  missing?: { title: string; items: string[] }
  tone?: 'pale'
}

/** One therapist: name and title on the left, her own words on the right. */
export const Profile: React.FC<Props> = ({ id, name, role, motto, text, source, missing, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap profile">
      <div>
        <h2>{name}</h2>
        {role && <p className="role">{joined(role)}</p>}
      </div>
      <div className="prose">
        {motto && (
          <blockquote className="motto">
            <p>{motto.text}</p>
            <footer>{motto.by}</footer>
          </blockquote>
        )}
        <Paragraphs text={text} />
        {missing && <Placeholder bare {...missing} />}
        <p className="source">
          <Md>{source}</Md>
        </p>
      </div>
    </div>
  </section>
)
