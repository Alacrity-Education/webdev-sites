import React from 'react'
import { texts } from '@/data/site'
import type { Lang } from '@/types'
import { ContactButtons, Facts, mailto } from './ui'

export const ContactPage: React.FC<{ lang: Lang }> = ({ lang }) => {
  const t = texts.contact
  return (
    <>
      <div className="wrap page-head">
        <h1>{t.title[lang]}</h1>
        <p className="lead">{t.lead[lang]}</p>
        <ContactButtons lang={lang} mail={mailto(lang, 'Ramina')} />
      </div>
      <section className="wrap group">
        <Facts lang={lang} />
        <p className="placeholder">
          <strong>{t.todo[lang]}</strong> {t.todoText[lang]}
        </p>
      </section>
    </>
  )
}
