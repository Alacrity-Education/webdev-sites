import React from 'react'
import type { Show } from './content'
import { Pic } from './Pic'
import { ageEn, ageRo } from './text'

export type CardShow = Pick<Show, 'slug' | 'title' | 'min' | 'max' | 'minutes' | 'poster' | 'premiere'>

export const ShowCard = ({ show, level = 2, lang = 'ro' }: { show: CardShow; level?: 2 | 3; lang?: 'ro' | 'en' }) => {
  const H = `h${level}` as 'h2'
  const en = lang === 'en'
  return (
    <article className="card">
      <div className="card-img" style={{ background: show.poster.bg }} data-whole={show.poster.bg ? '' : undefined}>
        <Pic photo={show.poster} sizes="(min-width: 1024px) 270px, (min-width: 640px) 33vw, 50vw" alt="" />
      </div>
      <H>
        <a href={`${en ? '/en/performances' : '/spectacole'}/${show.slug}`}>{show.title}</a>
      </H>
      <p>
        <span className="age">{en ? ageEn(show) : ageRo(show)}</span>{' '}
        <span className="mins">
          {show.minutes ? `${show.minutes}${'\u00a0'}min` : en ? 'running time not published' : 'durată nepublicată'}
        </span>
      </p>
    </article>
  )
}
