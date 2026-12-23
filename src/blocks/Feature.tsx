import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** One large picture beside a heading, a text and a link. */
export const Feature: React.FC<{ title: string; text: string[]; image: Media; actions?: Action[] }> = ({ title, text, image, actions }) => (
  <section className="band tone-navy">
    <div className="wrap feature">
      <Picture media={image} sizes="(min-width: 56rem) 30rem, 92vw" />
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
