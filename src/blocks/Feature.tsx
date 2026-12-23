import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action, Photo } from '@/types'

/** One product with the firm's photo beside a short text. */
export const Feature: React.FC<{ title: string; photo: Photo; text: string[]; actions?: Action[] }> = ({ title, photo, text, actions }) => (
  <section className="band">
    <div className="wrap feature">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt={photo.alt} className="photo" height={photo.height} loading="lazy" src={photo.url} width={photo.width} />
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
