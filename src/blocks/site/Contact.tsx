import React from 'react'

import { getFooter, type Img } from '@/components/site/content'
import { A, nb, Photo, Section, type Common } from '@/components/site/ui'

/** The address, from footer.json, so it is written once. With a photo of the building on /contact. */
export const Contact: React.FC<Common & { image?: Img }> = async ({ image, ...rest }) => {
  const { contact } = await getFooter()
  return (
    <Section {...rest}>
      <div className={image ? 'split' : undefined}>
        <div>
          <address className="lead">
            <strong>{contact.name}</strong>
            {contact.address.map((l) => (
              <React.Fragment key={l}>
                <br />
                {nb(l)}
              </React.Fragment>
            ))}
          </address>
          <p className="buttons">
            <A href={contact.map.href} className="button button--line">
              {contact.map.label}
            </A>
          </p>
        </div>
        {image && <Photo image={image} />}
      </div>
    </Section>
  )
}
