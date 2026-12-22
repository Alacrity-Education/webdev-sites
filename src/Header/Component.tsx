import React from 'react'

import { HeaderClient } from './Component.client'
import { citesteMeniul } from './meniu'

export async function Header() {
  return <HeaderClient {...await citesteMeniul()} />
}
