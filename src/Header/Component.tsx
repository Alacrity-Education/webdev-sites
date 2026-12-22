import { getNav } from '@/bjt/data'
import { CATALOG_URL } from '@/utilities/siteMetadata'
import React from 'react'
import { HeaderClient } from './Component.client'

export async function Header() {
  const { items } = await getNav()
  return <HeaderClient catalog={CATALOG_URL} items={items} />
}
