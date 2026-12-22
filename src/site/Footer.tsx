import React from 'react'
import { AGENCY, CTA, EMAIL, FACEBOOK, INSTAGRAM, NAV, OFFICIAL, PHONE, PHONE2, PUBLIC_INFO } from './nav'
import { Ext } from './parts'
import type { MenuLink } from './SiteMenu'

const about = NAV.find((i) => i.children)!
const single = [...NAV.filter((i) => !i.children), CTA] as MenuLink[]
const Links = ({ items }: { items: MenuLink[] }) => (
  <ul>
    {items.map((l) => (
      <li key={l.label}>
        <a href={l.href}>{l.label}</a>
      </li>
    ))}
  </ul>
)

export const Footer = () => (
  <footer className="foot">
    <div className="wrap foot-cols">
      <div className="foot-id">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo-alb.svg" width={124} height={145} alt="" />
        <p>
          <strong>Teatrul „Alexandru Davila” Pitești</strong>
          <br />
          Strada Victoriei nr.&nbsp;9, Pitești, Argeș
        </p>
        <p>
          Agenția de bilete: <a href={AGENCY.href}>{AGENCY.label}</a>
          <br />
          Secretariat: <a href={PHONE.href}>{PHONE.label}</a>, <a href={PHONE2.href}>{PHONE2.label}</a>
          <br />
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
        <p>
          <Ext href={FACEBOOK}>Facebook</Ext> {' · '} <Ext href={INSTAGRAM}>Instagram</Ext>
        </p>
        <p>Instituție publică de cultură finanțată de Consiliul Județean Argeș.</p>
      </div>
      <nav aria-label="Meniu din subsol">
        <div>
          <h2>Spectacole</h2>
          <Links items={[...single, { label: 'Regulament pentru public', href: '/regulament' }]} />
        </div>
        <div>
          <h2>Despre noi</h2>
          <Links items={about.children!.filter((c): c is MenuLink => 'href' in c)} />
          <Links items={[{ label: 'Echipa', href: '/echipa' }]} />
        </div>
        <div>
          <h2>Informații de interes public</h2>
          <Links items={PUBLIC_INFO} />
        </div>
      </nav>
    </div>
    <div className="wrap legal">
      <p>
        Propunere de redesign realizată de Alacrity. Site neoficial; site-{'\u2060'}ul oficial:{' '}
        <a href={OFFICIAL}>teatruldavila.ro</a>
      </p>
    </div>
  </footer>
)
