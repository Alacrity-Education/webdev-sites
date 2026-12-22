import React from 'react'
import { A } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section } from './Section'

/** The company's two advertisements: the video opens on YouTube, the sound plays here from the company's own site. */
export const Spots: React.FC<{ video: { title: string; text: string; href: string; image: Media }; audio: { title: string; text: string; src: string } }> = ({ video, audio }) => (
  <Section>
    <ul className="cards cards-2">
      <li className="card spot">
        <h2 className="as-h3">{video.title}</h2>
        <p>{video.text}</p>
        <A className="video" href={video.href}>
          <Picture media={video.image} />
          <span>Vedeți spotul pe YouTube</span>
        </A>
      </li>
      <li className="card spot">
        <h2 className="as-h3">{audio.title}</h2>
        <p>{audio.text}</p>
        <audio aria-label={audio.title} controls preload="none" src={audio.src} />
      </li>
    </ul>
  </Section>
)
