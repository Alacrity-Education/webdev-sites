import React from 'react'

import { SITE_NAME } from '@/utilities/siteMetadata'

/** The bar's oval seal, simplified from the letterhead of its decisions, and the name. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/sigla.svg" alt="" width={140} height={112} />
    <span>{SITE_NAME}</span>
  </span>
)
