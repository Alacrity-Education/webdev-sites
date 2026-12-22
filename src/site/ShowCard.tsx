import React from 'react'
import type { Show } from './content'
import { Pic } from './Pic'

export type CardShow = Pick<Show, 'slug' | 'title' | 'by' | 'age' | 'min' | 'max' | 'poster'>

export const ShowCard = ({ show, level = 2 }: { show: CardShow; level?: 2 | 3 }) => {
  const H = `h${level}` as 'h2'
  const { poster } = show
  return (
    <article className="card">
      <div
        className="card-img"
        data-whole={poster?.bg && (poster.width > poster.height * 1.2 ? 'middle' : 'bottom')}
        style={{ background: poster?.bg }}
      >
        {poster ? (
          <Pic photo={poster} sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw" alt="" />
        ) : (
          <span>Afiș nepublicat</span>
        )}
      </div>
      <H>
        <a href={`/spectacole/${show.slug}`}>{show.title}</a>
      </H>
      <p>{show.age}</p>
    </article>
  )
}
