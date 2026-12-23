import React from 'react'
import { joined, Paragraphs } from '@/components/Md'

/** Phone and e-mail inside the double frame of the company's logo. */
export const ContactCard: React.FC<{ title: string; text: string[]; phone: string; phoneHref: string; email: string }> = ({ title, text, phone, phoneHref, email }) => (
  <section className="band tone-pale">
    <div className="wrap">
      <div className="card">
        <div>
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
        </div>
        <p className="card-links">
          <a className="card-phone" href={phoneHref}>
            {phone}
          </a>
          <a href={`mailto:${email}`}>{email}</a>
        </p>
      </div>
    </div>
  </section>
)
