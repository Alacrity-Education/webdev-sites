import React from 'react'
import type { Group } from '@/data/fleet'

/** Our own side view of a machine type (public/utilaje). All are drawn to one scale and stand on their lower edge. */
export const Drawing: React.FC<{ group: Group; className?: string }> = ({ group, className }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="" className={`drawing ${className ?? ''}`} height={112} src={group.drawing} style={{ '--w': group.width } as React.CSSProperties} width={group.width} />
)
