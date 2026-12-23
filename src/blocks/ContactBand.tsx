import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { ContactList } from './ContactList'

/** How to ask for an offer, at the end of a page. */
export const ContactBand: React.FC<{ title: string; text: string[]; plain?: boolean }> = ({ title, text, plain }) => (
  <section className={`band offer${plain ? ' offer-plain' : ''}`} id="oferta">
    <div className="wrap">
      <div>
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
      </div>
      <ContactList />
    </div>
  </section>
)
