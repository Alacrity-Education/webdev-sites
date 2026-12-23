import React from 'react'
import { getGlobal } from '@/data/site'
import type { Contact, Range } from '@/types'
import { EquipmentList } from './EquipmentList'

export async function Equipment() {
  const [range, { email }] = await Promise.all([getGlobal<Range>('utilaje'), getGlobal<Contact>('contact')])
  return <EquipmentList {...range} email={email} />
}
