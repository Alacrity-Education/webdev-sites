import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Md, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Action, Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { text: string[]; more: { title: string; links: Action[] }; notice: string }

/** Contact, the groups of the menu, the company's documents and the notice that the site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [footer, nav] = await Promise.all([getGlobal<Record<Lang, FooterData>>('footer'), getGlobal<Record<Lang, Nav>>('header')])
  const f = footer[lang]
  const { items } = nav[lang]
  const list = (links: Action[]) => (
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href} lang={lang}>
            {l.label}
          </A>
        </li>
      ))}
    </ul>
  )
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-contact">
            <Logo alt="Casa de Traduceri" white />
            <Paragraphs lang={lang} text={f.text} />
          </div>
          {items.map(
            (i) =>
              i.children && (
                <div key={i.label}>
                  <h2>{i.label}</h2>
                  {list(i.children as MenuLink[])}
                </div>
              ),
          )}
          {/* Items of the bar without a group share a column. */}
          <div className="footer-single">
            {items.map(
              (i) =>
                i.href && (
                  <h2 key={i.href}>
                    <A href={i.href} lang={lang}>
                      {i.label}
                    </A>
                  </h2>
                ),
            )}
          </div>
          <div>
            <h2>{f.more.title}</h2>
            {list(f.more.links)}
          </div>
        </div>
        <p className="footer-notice">
          <Md lang={lang}>{f.notice}</Md>{' '}
          <A href={OFFICIAL_URL} lang={lang}>
            {OFFICIAL_URL}
          </A>
        </p>
      </div>
    </footer>
  )
}
