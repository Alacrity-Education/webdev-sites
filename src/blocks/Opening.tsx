import React from 'react'
import { FieldDrawing } from '@/components/FieldDrawing'
import { Buttons } from '@/components/Link'
import { FIELDS } from '@/i18n'
import type { Action, Field, Lang, Page } from '@/types'

/** First screen of the home page: the logo's three squares on one line, one for each field. */
export const Opening: React.FC<{
  lang: Lang
  title: string
  lead: string
  actions: Action[]
  fields: { field: Field; text: string }[]
}> = ({ lang, title, lead, actions, fields }) => (
  <section className="opening">
    <div className="wrap opening-head">
      <h1>{title}</h1>
      <div>
        <p className="lead">{lead}</p>
        <Buttons actions={actions} lang={lang} />
      </div>
    </div>
    <ul className="wrap squares">
      {fields.map((f) => (
        <li key={f.field}>
          <FieldDrawing field={f.field} />
          <div>
            <h2>{FIELDS[lang][f.field]}</h2>
            <p>{f.text}</p>
          </div>
        </li>
      ))}
    </ul>
  </section>
)

export const PageHead: React.FC<{ page: Page }> = ({ page: { hero } }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{hero.title}</h1>
      {hero.lead && <p className="lead">{hero.lead}</p>}
    </div>
  </div>
)
