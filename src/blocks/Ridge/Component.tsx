import React from 'react'
import { Paragraphs } from '@/components/Md'
import { Ridge, type Peak } from '@/components/Ridge'

export const RidgeBlock: React.FC<{ title: string; text: string[]; peaks: Peak[]; short: string[]; caption: string }> = ({ title, text, peaks, short, caption }) => (
  <section className="ridge-band">
    <div className="wrap ridge-text">
      <h2>{title}</h2>
      <div>
        <Paragraphs text={text} />
        <p className="note">{caption}</p>
      </div>
    </div>
    <Ridge peaks={peaks} short={short} label={`${title}: ${peaks.map((p) => `${p.name} ${p.alt} m`).join(', ')}`} />
  </section>
)
