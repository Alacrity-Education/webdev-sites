import React from 'react'
import { ProjectList } from '@/components/ProjectList'
import { Buttons } from '@/components/Md'
import { getPages, getProjects } from '@/data/site'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Cards of finished works: the ids given, those of one product, or all of them with a filter by product. */
export const Projects = async ({ ids, product, filter, actions, ...section }: SectionProps & { ids?: number[]; product?: string; filter?: boolean; actions?: Action[] }) => {
  const [all, pages] = await Promise.all([getProjects(), getPages()])
  const list = ids ? ids.map((id) => all.find((p) => p.id === id)!) : all.filter((p) => !product || p.products.includes(product))
  const filters = pages
    .filter((p) => p.slug.startsWith('produse/'))
    .map((p) => ({ id: p.slug.slice(8), label: p.title, count: all.filter((x) => x.products.includes(p.slug.slice(8))).length }))
    .filter((f) => f.count)
  return (
    <Section {...section}>
      <ProjectList
        filters={filter ? filters : undefined}
        items={list.map((p) => ({ slug: p.slug, title: p.title, short: p.short, products: p.products, image: p.images[0]!, count: p.images.length }))}
        level={section.title ? 'h3' : 'h2'}
      />
      <Buttons actions={actions} />
    </Section>
  )
}
