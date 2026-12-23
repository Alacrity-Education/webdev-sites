import React from 'react'
import { AreaPlan } from '@/components/AreaPlan'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** The office: its entrance on one side, the contact data on the other. */
export const Office: React.FC<{ title: string; photo: Media; facts: Fact[]; note?: string; actions?: Action[] }> = ({ title, photo, facts, note, actions }) => (
  <section className="band">
    <div className="wrap office">
      <Picture className="frame-shop" media={photo} />
      <div>
        <h2>{joined(title)}</h2>
        <FactList items={facts} />
        {note && (
          <p className="note">
            <Md>{note}</Md>
          </p>
        )}
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)

/** How to find the entrance. */
export const Plan: React.FC<{ id: string; title: string; text: string[]; photo: Media; actions?: Action[] }> = ({ id, title, text, photo, actions }) => (
  <section className="band tone-pale" id={id}>
    <div className="wrap plan">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
        <Picture media={photo} />
      </div>
      <AreaPlan />
    </div>
  </section>
)
