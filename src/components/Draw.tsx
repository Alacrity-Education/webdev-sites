import React from 'react'
import type { Drawing } from '@/types'

/** A drawing from public/desene. */
export const Draw: React.FC<{ drawing: Drawing; width?: number; height?: number; eager?: boolean }> = ({ drawing, width = 480, height = 320, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={drawing.alt} height={height} loading={eager ? 'eager' : 'lazy'} src={`/desene/${drawing.file}.svg`} width={width} />
)
