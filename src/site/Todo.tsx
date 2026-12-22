import React from 'react'

/** Loc marcat pentru ce lipsește din surse. */
export const Todo: React.FC<{ text: string }> = ({ text }) => (
  <p className="todo">
    <strong>De completat de instituție:</strong> {text}
  </p>
)
