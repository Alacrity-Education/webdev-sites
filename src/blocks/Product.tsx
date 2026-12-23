import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import type { SectionProps } from './Section'

type Part = { title?: string; text?: string[]; list?: string[]; ordered?: boolean }

/** Text about one product, with its published dimensions in a panel beside it. */
export const Product: React.FC<Omit<SectionProps, 'intro'> & { parts: Part[]; specs?: { label: string; value: string }[]; specsTitle?: string; note?: string }> = ({
  title,
  id,
  tone,
  parts,
  specs,
  specsTitle = 'Dimensiuni și culori',
  note,
}) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap${specs ? ' product' : ''}`}>
      <div className="prose">
        {title && <h2>{joined(title)}</h2>}
        {parts.map((p, i) => {
          const List = p.ordered ? 'ol' : 'ul'
          return (
            <React.Fragment key={i}>
              {p.title && (title ? <h3>{joined(p.title)}</h3> : <h2>{joined(p.title)}</h2>)}
              <Paragraphs text={p.text} />
              {p.list && (
                <List className="bullets">
                  {p.list.map((l) => (
                    <li key={l}>
                      <Md>{l}</Md>
                    </li>
                  ))}
                </List>
              )}
            </React.Fragment>
          )
        })}
      </div>
      {specs && (
        <aside className="specs">
          <h2>{specsTitle}</h2>
          <dl>
            {specs.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                {s.value.split('\n').map((v) => (
                  <dd key={v}>
                    <Md>{v}</Md>
                  </dd>
                ))}
              </div>
            ))}
          </dl>
          {note && (
            <p>
              <Md>{note}</Md>
            </p>
          )}
        </aside>
      )}
    </div>
  </section>
)
