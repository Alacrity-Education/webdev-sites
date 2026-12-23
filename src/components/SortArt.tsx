import React from 'react'
import type { Sort } from '@/types'

/** A small heap of one size, drawn to scale: --mm in globals.css is the length of one millimetre. */
export const SortArt: React.FC<{ art: NonNullable<Sort['art']> }> = ({ art }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="" className="sort-art" height={Math.round(art.h * 4)} src={art.src} style={{ '--w': art.w } as React.CSSProperties} width={Math.round(art.w * 4)} />
)
