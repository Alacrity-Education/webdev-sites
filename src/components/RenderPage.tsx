import React from 'react'
import type { Action, Page } from '@/types'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getGlobal } from '@/data/site'
import { Hero } from './Hero'
import { Buttons, Paragraphs } from './Md'

type Band = { title: string; text: string[]; actions: Action[] }

export const RenderPage: React.FC<{ page: Page }> = async ({ page }) => {
  const band = page.noContactBand ? null : await getGlobal<Band>('contact-band')
  return (
    <>
      <Hero hero={page.hero} />
      <RenderBlocks blocks={page.layout} />
      {band && (
        <section className="band tone-pale">
          <div className="wrap contact-band">
            <div className="prose">
              <h2>{band.title}</h2>
              <Paragraphs text={band.text} />
            </div>
            <Buttons actions={band.actions} />
          </div>
        </section>
      )}
    </>
  )
}
