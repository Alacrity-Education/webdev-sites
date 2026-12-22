import React from 'react'
import { A, joined } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { Picture } from '@/components/Picture'
import { getContact } from '@/data/site'
import { T } from '@/i18n'
import type { Lang, Media } from '@/types'

export const ContactBlock: React.FC<{ lang: Lang; image: Media }> = async ({ lang, image }) => {
  const t = T[lang]
  const c = await getContact()
  return (
    <section className="contact wrap">
      <dl>
        <div>
          <dt>{t.mobile}</dt>
          <dd>
            <Phones phones={c.phones} />
          </dd>
        </div>
        <div>
          <dt>{t.email}</dt>
          <dd>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
        <div>
          <dt>{t.seat}</dt>
          <dd>
            <address>
              {c.address[lang].map((l) => (
                <span key={l}>{joined(l)}</span>
              ))}
            </address>
            <A href={c.map} lang={lang}>
              {t.map}
            </A>
          </dd>
        </div>
        <div>
          <dt>{t.fax}</dt>
          <dd>{c.fax}</dd>
        </div>
        <div>
          <dt>{t.web}</dt>
          <dd>
            <A href={c.web.href} lang={lang}>
              {c.web.label}
            </A>
          </dd>
        </div>
      </dl>
      <Picture lang={lang} media={image} />
    </section>
  )
}
