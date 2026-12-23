import React from 'react'
import { getGlobal } from '@/data/site'
import { Picture } from './Picture'
import type { Media } from '@/types'

/** The company's logo, linked from its own site. */
export const Logo: React.FC = async () => {
  const { logo } = await getGlobal<{ logo: Media }>('header')
  return <Picture className="logo" media={logo} priority />
}
