import React from 'react'
import { getMachines } from '@/data/site'
import { PickerForm } from './PickerForm'

/** Machines by consumption. Only those with a minimum per day; the others are named in a line below. */
export const Picker = async ({ id }: { id?: string }) => (
  <PickerForm
    id={id}
    machines={(await getMachines())
      .filter((m) => m.min?.per === 'zi')
      .map(({ slug, name, image, short, min, where }) => ({ slug, name, image, short, min, where }))}
  />
)
