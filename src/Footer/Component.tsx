import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal, getProjects } from '@/data/site'
import type { Nav } from '@/Header/Component'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; notice: string }

const Column: React.FC<{ title: string; links: { label: string; href: string }[] }> = ({ title, links }) => (
  <nav aria-label={`${title}, în subsol`}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Contact, the same groups as the menu, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav, projects] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getProjects()])
  const pages = nav.items.map((i) => ({ label: i.label, href: i.href ?? '/proiecte' }))
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo stacked />
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          <Column links={pages} title="Pagini" />
          <Column links={projects.map((p) => ({ label: `${p.project.name}, ${p.project.town}`, href: `/${p.slug}` }))} title="Proiecte" />
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
