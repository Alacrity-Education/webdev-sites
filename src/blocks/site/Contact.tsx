import React from 'react'

import { A, type Common, nb, Section } from '@/components/ui'
import { getHotel } from '@/site/content'
import { strings } from '@/site/strings'

/** Phone, e-mail and address, from footer.json. */
export const Contact: React.FC<Common> = async (props) => {
  const { phone, email, address, map } = await getHotel()
  const s = strings[props.lang]
  return (
    <Section {...props}>
      <dl className="contact">
        <div>
          <dt>{s.phone}</dt>
          <dd>
            <a className="tel" href={phone.href}>
              {nb(phone.number)}
            </a>
          </dd>
        </div>
        <div>
          <dt>{s.email}</dt>
          <dd>
            <a href={`mailto:${email}`}>{email}</a>
          </dd>
        </div>
        <div>
          <dt>{s.address}</dt>
          <dd>
            {address.map((l) => (
              <React.Fragment key={l}>
                {nb(l)}
                <br />
              </React.Fragment>
            ))}
            <A href={map} lang={props.lang}>
              {s.map}
            </A>
          </dd>
        </div>
      </dl>
    </Section>
  )
}
