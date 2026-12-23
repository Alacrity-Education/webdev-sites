import React from 'react'
import { Md } from './Md'

export const PageHead: React.FC<{ title: string; lead?: string }> = ({ title, lead }) => (
  <div className="page-head wrap">
    <h1>{title}</h1>
    {lead && (
      <p className="lead">
        <Md>{lead}</Md>
      </p>
    )}
  </div>
)
