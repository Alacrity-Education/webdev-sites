import React from 'react'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** The same line under every product list. */
export const Confirm = async () => {
  const { phone } = await getGlobal<Contact>('contact')
  return (
    <p className="note">
      Prețul, modelul și disponibilitatea se confirmă înainte de comandă, la telefon <a href={phone.href}>{phone.label}</a>.
    </p>
  )
}
