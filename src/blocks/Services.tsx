import React from 'react'
import { A, Buttons, joined, Paragraphs } from '@/components/Md'
import { ServiceDrawing } from '@/components/ServiceDrawing'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Service = { name: string; drawing: string; href?: string }

/** The services by name, each with its drawing. With `href` the whole card is a link (home page);
 *  a group with its own button stands beside its cards (services page). */
export const Services: React.FC<SectionProps & { items: Service[]; text?: string[]; actions?: Action[] }> = ({ items, text, actions, ...section }) => (
  <Section {...section} beside={!!actions}>
    <ul className={`services services-${items.length}`}>
      {items.map((s) => {
        const body = (
          <>
            <ServiceDrawing name={s.drawing} />
            <h3>{joined(s.name)}</h3>
          </>
        )
        return (
          <li key={s.name}>
            {s.href ? (
              <A className="service" href={s.href}>
                {body}
              </A>
            ) : (
              <div className="service">{body}</div>
            )}
          </li>
        )
      })}
    </ul>
    {(text || actions) && (
      <div className="group-text">
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    )}
  </Section>
)
