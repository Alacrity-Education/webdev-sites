import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Photo } from '@/types'

/** All services as short rows that lead to their full text, with one tall photo beside them. */
export const ServiceRows: React.FC<{ title: string; photo: Photo; items: { label: string; href: string; text: string }[] }> = ({
  title,
  photo,
  items,
}) => (
  <section className="band tone-pale">
    <div className="wrap service-rows">
      <Picture focus={photo.focus} media={photo.image} />
      <div>
        <h2>{joined(title)}</h2>
        <ul>
          {items.map((i) => (
            <li key={i.href}>
              <Link href={i.href}>
                <strong>{i.label}</strong>
                <span>{joined(i.text)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
)
