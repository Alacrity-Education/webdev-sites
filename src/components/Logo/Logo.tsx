import React from 'react'

import { SITE_FULL_NAME } from '@/utilities/siteMetadata'

/** The outline of the chamber's counties, from the drawing on its own home page, and its name. */
export const Logo: React.FC<{ light?: boolean }> = ({ light }) => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={light ? '/semn-alb.svg' : '/semn.svg'} alt="" width={76} height={56} />
    <span>{SITE_FULL_NAME}</span>
  </span>
)
