import React from 'react'
import type { Event, Show } from './content'
import { TICKETS } from './nav'
import { Ext, Section, Todo } from './parts'
import { Pic } from './Pic'
import { Past, Upcoming } from './Program'
import { ShowCard } from './ShowCard'
import { ageRo, minutesRo, premiereRo } from './text'

export const Text = ({ items }: { items: string[] }) =>
  items.map((t) =>
    t.includes('\n') ? (
      <p key={t} className="verse">
        {t}
      </p>
    ) : (
      <p key={t}>{t}</p>
    ),
  )

export const Credits = ({ items }: { items: [string, string][] }) => (
  <dl className="credits">
    {items.map(([role, name]) => (
      <div key={role}>
        <dt>{role}</dt>
        <dd>{name}</dd>
      </div>
    ))}
  </dl>
)

export const Photos = ({ show }: { show: Show }) =>
  show.photos ? (
    <ul className="photos" data-n={show.photos.length}>
      {show.photos.map((p) => (
        <li key={p.id}>
          <Pic photo={p} sizes="(min-width: 768px) 33vw, 100vw" />
        </li>
      ))}
    </ul>
  ) : null

export function ShowPage({ show, near, events, checked }: {
  show: Show
  near: Show[]
  events: Event[]
  checked: string
}) {
  const mine = events.filter((e) => e.show === show.slug)
  return (
    <>
      <article className="section">
        <div className="wrap show">
          <div className="show-poster">
            <Pic photo={show.poster} sizes="(min-width: 768px) 400px, 90vw" eager />
          </div>
          <div className="show-text">
            <p className="back">
              <a href="/spectacole">Repertoriu curent</a>
            </p>
            <h1>{show.title}</h1>
            {show.by?.map((b) => (
              <p key={b} className="by">
                {b}
              </p>
            ))}
            <dl className="ticket">
              <div>
                <dt>Vârsta</dt>
                <dd>{ageRo(show)}</dd>
              </div>
              <div>
                <dt>Durata</dt>
                <dd>{minutesRo(show.minutes)}</dd>
              </div>
              {show.premiere && (
                <div>
                  <dt>Premiera</dt>
                  <dd>{premiereRo(show.premiere)}</dd>
                </div>
              )}
              {show.place && (
                <div>
                  <dt>Se poate juca</dt>
                  <dd>{show.place === 'interior' ? 'în interior' : 'în interior și în aer liber'}</dd>
                </div>
              )}
            </dl>
            {show.text ? <Text items={show.text} /> : <Todo>prezentarea spectacolului, pe care teatrul nu o publică încă.</Todo>}
            {show.textBy && <p className="signed">{show.textBy}</p>}
            <p className="buttons">
              <Ext className="btn" href={TICKETS}>
                Bilete pe Eventim
              </Ext>
              <a className="btn ghost" href="/bilete">
                Prețuri și casierie
              </a>
            </p>

            <h2>Când se joacă</h2>
            <Upcoming events={mine} checked={checked} />
            {mine.length > 0 && (
              <details>
                <summary>Date din toamna anului 2026</summary>
                <Past events={mine} limit={20} />
              </details>
            )}

            {(show.credits.length > 0 || show.cast) && <h2>Echipa spectacolului</h2>}
            <Credits items={show.credits} />
            {show.cast && (
              <>
                <h3>Distribuția</h3>
                {show.cast.length > 1 ? (
                  <ul className="cast">
                    {show.cast.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                ) : (
                  <p>{show.cast[0]}</p>
                )}
              </>
            )}
            {show.crew.length > 0 && (
              <details>
                <summary>Echipa tehnică</summary>
                <Credits items={show.crew} />
              </details>
            )}
            {show.awards && (
              <>
                <h2>Premii</h2>
                <ul className="list">
                  {show.awards.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </>
            )}
            {show.note && <p className="note">{show.note}</p>}
            <p className="note">
              Sursa: <Ext href={show.source}>pagina spectacolului pe site-{'\u2060'}ul teatrului</Ext>
              {show.fromEnglish && show.en && (
                <>
                  ; {show.fromEnglish}, din <Ext href={show.en.source}>pagina în engleză</Ext>
                </>
              )}
              .
            </p>
          </div>
        </div>
        <div className="wrap">
          <Photos show={show} />
        </div>
      </article>
      <Section title="Pentru vârste apropiate" tint>
        <div className="cards">
          {near.map((s) => (
            <ShowCard key={s.slug} show={s} level={3} />
          ))}
        </div>
      </Section>
    </>
  )
}
