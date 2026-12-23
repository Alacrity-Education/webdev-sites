import React from 'react'
import { Md } from '@/components/Md'

/** Small print at the end of a page: the EU project, or where the text comes from and how old it is. */
export const Note: React.FC<{ text: string[] }> = ({ text }) => (
  <div className="wrap note">
    {text.map((t, i) => (
      <p key={i}>
        <Md>{t}</Md>
      </p>
    ))}
  </div>
)
