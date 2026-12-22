import React from 'react'
import { Md } from '@/components/Md'

/** Where the facts of the page come from, and when they were read. */
export const Source: React.FC<{ text: string }> = ({ text }) => (
  <p className="wrap source">
    <Md>{text}</Md>
  </p>
)
