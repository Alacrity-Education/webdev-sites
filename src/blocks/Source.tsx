import React from 'react'
import { Md } from '@/components/Md'

/** Where the text of a page comes from and how old it is, with links to more. */
export const Source: React.FC<{ text: string }> = ({ text }) => (
  <p className="wrap source">
    <Md>{text}</Md>
  </p>
)
