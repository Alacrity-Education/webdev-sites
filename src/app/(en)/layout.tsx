import React from 'react'
import { Address, Phones } from '@/blocks/Visit'
import { Brand } from '@/components/Brand'
import { Header } from '@/Header/Component'
import { getLab } from '@/data/site'
import { Shell, shellMetadata } from '../Shell'
import { ENGLISH_ADDRESS, ENGLISH_NAV } from './nav'

export const metadata = shellMetadata

const Footer: React.FC = async () => {
  const lab = await getLab()
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-lab">
          <Brand />
          <p>
            {lab.legalName}
            <Address lab={{ ...lab, address: ENGLISH_ADDRESS }} />
          </p>
          <p>
            <Phones lab={lab} />
            <a className="phone" href={`mailto:${lab.contact.email}`}>
              {lab.contact.email}
            </a>
          </p>
        </div>
        <p className="footer-notice">
          Redesign proposal by Alacrity. Unofficial website; official website: <a href={lab.official.url}>{lab.official.label}</a>
        </p>
      </div>
    </footer>
  )
}


export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <Shell footer={<Footer />} header={<Header lang="en" nav={ENGLISH_NAV} />} lang="en">
      {children}
    </Shell>
  )
}
