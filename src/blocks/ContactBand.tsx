import React from 'react'
import { Buttons, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Lang, Media } from '@/types'

type Props = { title: string; phone: Action; text: string[]; actions?: Action[]; photo?: Media; lang: Lang }

/** Phone number in large type, address, and the building. */
export const ContactBand: React.FC<Props> = ({ title, phone, text, actions, photo, lang }) => (
  <section className="band tone-blue">
    <div className="wrap contact-band">
      <div className="prose">
        <h2>{title}</h2>
        <p className="big-phone">
          <a href={phone.href}>{phone.label}</a>
        </p>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      {photo && <Picture lang={lang} media={photo} />}
    </div>
  </section>
)
