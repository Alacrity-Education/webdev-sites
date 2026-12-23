import React from 'react'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { A } from './Md'

/** The one line every product list and product page ends with. */
export const Confirm: React.FC<{ official: string }> = async ({ official }) => {
  const c = await getGlobal<Contact>('contact')
  return (
    <p className="note">
      Prețul și disponibilitatea se confirmă la <a href={c.phone.href}>{c.phone.label}</a> sau la <a href={`mailto:${c.email}`}>{c.email}</a>.{' '}
      <A href={official}>Vedeți pe ebactehnic.ro</A>
    </p>
  )
}
