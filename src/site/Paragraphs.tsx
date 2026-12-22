import React from 'react'

export const Paragraphs: React.FC<{ text: string[] }> = ({ text }) => (
  <>
    {text.map((p, i) => (
      <p key={i}>{p}</p>
    ))}
  </>
)
