'use client'
import React, { useState } from 'react'
import type { Media } from '@/types'
import { plainClick, Viewer } from './Viewer'

/** Photos of finished work. Each opens at full size. */
export const Photos: React.FC<{ images: Media[]; email: string }> = ({ images, email }) => {
  const [at, setAt] = useState<number | null>(null)
  return (
    <>
      <ul className="photos">
        {images.map((p, i) => (
          <li key={p.id}>
            <a href={p.url} onClick={(e) => plainClick(e, () => setAt(i))}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={p.alt} decoding="async" height={p.height} loading="lazy" src={p.url} width={p.width} />
              <span className="sr">, vedeți fotografia mare</span>
            </a>
          </li>
        ))}
      </ul>
      <Viewer at={at} email={email} setAt={setAt} slides={images.map((p) => ({ ...p, title: p.alt }))} />
    </>
  )
}
