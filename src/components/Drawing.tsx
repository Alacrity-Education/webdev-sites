import React from 'react'

/**
 * One of our own drawings from public/images/desene.svg. Names starting with "p-" are whole plants
 * (160 × 300, ground at 200, roots below); the others are products (120 × 120).
 * `cut` shows a plant only down to the ground.
 */
export const Drawing: React.FC<{ name: string; className?: string; cut?: boolean }> = ({ name, className, cut }) => {
  const plant = name.startsWith('p-')
  const [w, h] = plant ? [160, 300] : [120, 120]
  return (
    <svg aria-hidden="true" className={className} viewBox={`0 0 ${w} ${cut ? 200 : h}`}>
      <use height={h} href={`/images/desene.svg#${name}`} width={w} />
    </svg>
  )
}
