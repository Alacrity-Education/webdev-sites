import React from 'react'
import { Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

/** The company's own text beside its picture. */
export const About: React.FC<{ text: string[]; image: Media }> = ({ text, image }) => (
  <section className="band about">
    <div className="wrap about-grid">
      <div className="prose">
        <Paragraphs text={text} />
      </div>
      <Picture media={image} />
    </div>
  </section>
)
