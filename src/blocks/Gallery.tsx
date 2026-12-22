import React from 'react'
import { Photos } from '@/components/Photos'
import { getCompany } from '@/data/site'
import type { Media } from '@/types'
import { type Head, Section } from './Section'

export async function Gallery({ images, ...head }: Head & { images: Media[] }) {
  const { email } = await getCompany()
  return (
    <Section {...head}>
      <Photos email={email} images={images} />
    </Section>
  )
}
