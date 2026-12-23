import React from 'react'
import { Gallery } from '@/components/Gallery'
import { joined } from '@/components/Md'
import type { Lang, Photo } from '@/types'

/** Photos in two columns, enlarged on click. */
export const Photos: React.FC<{ lang: Lang; title: string; photos: Photo[]; tone?: 'pale' }> = ({ lang, title, photos, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`}>
    <div className="wrap photos">
      <h2>{joined(title)}</h2>
      <Gallery lang={lang} photos={photos} />
    </div>
  </section>
)
