import React from 'react'
import type { PageKey } from '@/types'

/** The four signs of the company's home page (picture, building, pin, envelope), redrawn, and a telephone. */
const PATHS: Record<Exclude<PageKey, 'home'> | 'phone', React.ReactNode> = {
  gallery: <path d="M3 8h42v32H3zm4 4v20l11-12 9 9 5-5 9 9V12zm25.500 2.500a4 4 0 1 1 0 8 4 4 0 0 1 0-8z" fillRule="evenodd" />,
  building: (
    <path
      d="M10 8h7V4h14v4h7v32h4v4H6v-4h4zm5 6v4h4v-4zm7 0v4h4v-4zm7 0v4h4v-4zm-14 8v4h4v-4zm7 0v4h4v-4zm7 0v4h4v-4zm-14 8v4h4v-4zm14 0v4h4v-4zm-7 0v10h4V30z"
      fillRule="evenodd"
    />
  ),
  location: <path d="M24 3a15 15 0 0 1 15 15c0 9-9 18-15 27C18 36 9 27 9 18A15 15 0 0 1 24 3zm0 9a6 6 0 1 0 0 12 6 6 0 0 0 0-12z" fillRule="evenodd" />,
  contact: <path d="M3 9h42L24 26zm0 5 13 10.500L3 36zm42 0v22L32 24.500zM3 39l16-12 5 4 5-4 16 12z" />,
  phone: (
    <path d="M13.200 21.600a30 30 0 0 0 13.200 13.200l4.400-4.400a2 2 0 0 1 2-.5 22.800 22.800 0 0 0 7.200 1.140 2 2 0 0 1 2 2V40a2 2 0 0 1-2 2A34 34 0 0 1 6 8a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2c0 2.500.4 4.900 1.140 7.140a2 2 0 0 1-.5 2.040z" />
  ),
}
export const Icon: React.FC<{ name: keyof typeof PATHS }> = ({ name }) => (
  <svg aria-hidden="true" className="icon" fill="currentColor" height="48" viewBox="0 0 48 48" width="48">
    {PATHS[name]}
  </svg>
)
