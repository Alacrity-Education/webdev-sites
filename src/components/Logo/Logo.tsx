import React from 'react'

import { SITE_FULL_NAME } from '@/utilities/siteMetadata'

/** The association's emblem (redrawn from its published logo) and its full name. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/sigla.svg" alt="" width={162} height={113} />
    <span>{SITE_FULL_NAME.replace(' a E', ' a\u00a0E').replace('din ', 'din\u00a0')}</span>
  </span>
)
