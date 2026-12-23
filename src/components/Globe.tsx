import React from 'react'
import type { Media } from '@/types'
import { Picture } from './Picture'

/** The globe of the company's logo, with a photo where the logo has the name. */
export const Globe: React.FC<{ media: Media; focus?: string }> = ({ media, focus }) => (
  <div className="globe">
    <svg aria-hidden="true" viewBox="0 0 800 714">
      <defs>
        <clipPath clipPathUnits="objectBoundingBox" id="globe-band">
          <path d="M.069 .108Q.5-.108 .931 .108A.4975 .782 0 0 1 .931 .892Q.5 1.108 .069 .892A.4975 .782 0 0 1 .069 .108Z" />
        </clipPath>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="400" cy="357" rx="398" ry="355" />
        <ellipse cx="400" cy="357" rx="270" ry="355" />
        <ellipse cx="400" cy="357" rx="151" ry="355" />
      </g>
    </svg>
    <Picture focus={focus} media={media} priority />
  </div>
)
