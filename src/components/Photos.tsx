'use client'
import React, { useState } from 'react'
import type { Media } from '@/types'
import { Img } from './Img'
import { joined } from './Md'
import { plainClick, Viewer } from './Viewer'

/** Photos that open at full size. `lead` shows the first one large; `captions` prints a line under each. */
export const Photos: React.FC<{ images: (Media & { caption?: string })[]; lead?: boolean; captions?: boolean; className?: string }> = ({
  images,
  lead,
  captions,
  className = '',
}) => {
  const [at, setAt] = useState<number | null>(null)
  return (
    <>
      <ul className={`photos ${lead ? 'photos-lead' : ''} ${className}`}>
        {images.map((p, i) => (
          <li key={p.url}>
            <a href={p.url} onClick={(e) => plainClick(e, () => setAt(i))}>
              <Img
                eager={lead && i === 0}
                m={p}
                sizes={lead && i === 0 ? '(min-width: 60rem) 48rem, 100vw' : '(min-width: 60rem) 24rem, 50vw'}
              />
              <span className="sr">, vedeți fotografia mare</span>
            </a>
            {captions && p.caption && <p>{joined(p.caption)}</p>}
          </li>
        ))}
      </ul>
      <Viewer at={at} setAt={setAt} slides={images.map((p) => ({ ...p, title: p.caption ?? p.alt }))} />
    </>
  )
}
