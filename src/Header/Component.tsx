import React from 'react'

import { getGlobal, type HeaderData } from '@/components/ccs/content'

import { HeaderClient } from './Component.client'

export async function Header() {
  return <HeaderClient data={await getGlobal<HeaderData>('header')} />
}
