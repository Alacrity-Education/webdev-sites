import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

/** A producer: its logo beside a few words. */
export const Maker: React.FC<{ title: string; text: string[]; image: Media; tone?: 'pale' }> = ({ title, text, image, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`}>
    <div className="wrap maker">
      <Picture media={image} />
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
      </div>
    </div>
  </section>
)
