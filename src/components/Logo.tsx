import React from 'react'
import { SITE_NAME } from '@/utilities/siteMetadata'

/** The firm's lettering, in its own outlines (public/logo.svg). Two words, so they can stand on two rows on phones. */
export const Logo: React.FC = () => (
  <span className="logo">
    <svg aria-hidden="true" viewBox="0 0 360 88">
      <use href="/logo.svg#ruady" />
    </svg>
    <svg aria-hidden="true" viewBox="0 0 460 88">
      <use href="/logo.svg#service" />
    </svg>
    <span className="sr">{SITE_NAME}</span>
  </span>
)
