import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getProjects } from '@/data/site'
import type { Page, ProjectPage } from '@/types'
import { Hero } from './Hero'
import { ProjectHead, ProjectNav } from './ProjectHead'

export const RenderPage = async ({ page, home }: { page: Page; home?: boolean }) => {
  if (!page.project)
    return (
      <>
        <Hero hero={page.hero} home={home} />
        <RenderBlocks blocks={page.layout} />
      </>
    )
  const all = await getProjects()
  const at = all.findIndex((p) => p.slug === page.slug)
  return (
    <>
      <ProjectHead page={page as ProjectPage} />
      <div className="project-body">
        <RenderBlocks blocks={page.layout} />
      </div>
      <ProjectNav next={all[(at + 1) % all.length]!} prev={all[(at - 1 + all.length) % all.length]!} />
    </>
  )
}
