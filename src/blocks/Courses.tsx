import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

type Item = { title: string; href: string; text: string; image: Media; focus?: string }

/** The products, one course each between navy flanges; the photos step sideways like the blocks of the logo. */
export const Courses: React.FC<{ title: string; items: Item[] }> = ({ title, items }) => (
  <section className="courses">
    <div className="wrap">
      <h2>{joined(title)}</h2>
    </div>
    <ul>
      {items.map((i) => (
        <li className="flange" key={i.href}>
          <div className="wrap">
            <Picture focus={i.focus} media={i.image} />
            <div>
              <h3>
                <Link href={i.href}>{joined(i.title)}</Link>
              </h3>
              <p>{joined(i.text)}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  </section>
)
