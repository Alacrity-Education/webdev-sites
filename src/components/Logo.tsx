import React from 'react'
import { SITE_NAME } from '@/utilities/siteMetadata'

/** The company's logo, traced from the one in its shop; white for the footer. */
export const Logo: React.FC<{ white?: boolean }> = ({ white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={SITE_NAME} className="logo" height={247} src={white ? '/fes-alb.svg' : '/fes.svg'} width={829} />
)
