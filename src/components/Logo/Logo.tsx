import React from 'react'

import { SITE_FULL_NAME, SITE_FULL_NAME_EN } from '@/utilities/siteMetadata'

/** The association's emblem (traced from its published logo) and its full name. */
export const Logo: React.FC<{ lang?: 'ro' | 'en' }> = ({ lang = 'ro' }) => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/sigla.svg" alt="" width={100} height={108} />
    <span>{lang === 'en' ? SITE_FULL_NAME_EN : SITE_FULL_NAME}</span>
  </span>
)
