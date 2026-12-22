import React from 'react'
import type { Site, Texts } from '@/types'
import { tel } from '@/utilities/phone'
import { Ext, joined } from './Text'

/** Phone, hours, address. The contact page adds the company's registration data. */
export const Facts: React.FC<{ site: Site; t: Texts; short?: boolean }> = ({ site, t, short }) => (
  <dl className="facts">
    <div>
      <dt>{t.contact.phone}</dt>
      <dd>
        <a className="big nowrap" href={tel(site.phone)}>
          {site.phone}
        </a>
      </dd>
    </div>
    <div>
      <dt>{t.contact.hours}</dt>
      <dd>
        <span className="big">{joined(t.contact.hoursText)}</span>
        <span className="small">{joined(t.contact.hoursNote)}</span>
      </dd>
    </div>
    <div>
      <dt>{t.contact.address}</dt>
      <dd>
        {joined(t.contact.addressText)}
        <span className="small">
          {!short && (
            <>
              {t.contact.gps}: {site.gps}
              <br />
            </>
          )}
          <Ext href={site.map} t={t}>
            {t.contact.map}
          </Ext>
        </span>
      </dd>
    </div>
    {!short && (
      <>
        <div>
          <dt>{t.contact.email}</dt>
          <dd>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <span className="small">
              {t.contact.form}{' '}
              <Ext href={t.contact.formHref} t={t}>
                {t.contact.formLink}
              </Ext>
            </span>
          </dd>
        </div>
        <div>
          <dt>{t.contact.company}</dt>
          <dd>
            {site.company}
            <span className="small">
              CUI {site.cui}
              <br />
              {t.contact.register} {site.register}
            </span>
          </dd>
        </div>
      </>
    )}
  </dl>
)
