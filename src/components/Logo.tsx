/* eslint-disable @next/next/no-img-element */
import React from 'react'
import { SITE_NAME } from '@/utilities/siteMetadata'

/** The company's logo, traced from its published picture. `white` is for dark ground. */
export const Logo: React.FC<{ white?: boolean }> = ({ white }) => (
  <img alt={SITE_NAME} className="logo" height={293} src={white ? '/sigla-alb.svg' : '/sigla.svg'} width={643} />
)
