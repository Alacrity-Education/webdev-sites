import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'

const MAIL = 'office@alexinternational.ro'
const FIELDS = [
  'Type of clothing (women, men or children)',
  'Woven, leather or knitted',
  'Number of styles and quantity per style',
  'What I can send (sketch, photo, sample, spec sheet, pattern)',
  'Fabric or yarn (mine, or bought by you)',
  'Delivery address',
]

/** How to ask for an offer: an e-mail that already lists what to fill in, or the phone. */
export const Offer: React.FC<{ title?: string; id?: string; text?: string[] }> = ({
  title = 'Tell us what you want to make',
  id,
  text = ['Send us your design and the quantity you have in mind by e-mail, or call us. The e-mail button opens a message with the main details to fill in.'],
}) => {
  const body = ['Hello,', '', 'I would like an offer for:', '', ...FIELDS.map((f) => `${f}: `), '', 'My company and phone number: '].join('\r\n')
  return (
    <section className="band offer" id={id}>
      <div className="wrap">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons
          actions={[
            { label: 'Write an e-mail', href: `mailto:${MAIL}?subject=${encodeURIComponent('Request for an offer')}&body=${encodeURIComponent(body)}` },
            { label: 'Call +40 722 272 727', href: 'tel:+40722272727' },
          ]}
        />
      </div>
    </section>
  )
}
