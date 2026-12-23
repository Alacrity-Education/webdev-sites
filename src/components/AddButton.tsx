'use client'
import React from 'react'
import { toggle, useRequest } from './request'

export const AddButton: React.FC<{ id: string; label: string; photo: string }> = ({ id, label, photo }) => {
  const on = useRequest().some((l) => l.id === id)
  return (
    <button aria-label={`${on ? 'Scoate din cerere' : 'Adaugă în cerere'}: ${label}`} className="add" data-on={on || undefined} onClick={() => toggle({ id, label, photo })} type="button">
      {on ? 'Scoate din cerere' : 'Adaugă în cerere'}
    </button>
  )
}
