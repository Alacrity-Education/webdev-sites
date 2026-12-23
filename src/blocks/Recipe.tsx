import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'

type Part = { title?: string; list: string[] }

/** One of the firm's recipes: ingredients on the left, method on the right. */
export const Recipe: React.FC<{ title: string; id: string; parts: Part[]; steps: string[]; product?: string }> = ({ title, id, parts, steps, product }) => (
  <article className="wrap recipe" id={id}>
    <h2>{joined(title)}</h2>
    <div className="recipe-grid">
      <div className="ingredients">
        {parts.map((p) => (
          <React.Fragment key={p.title ?? ''}>
            <h3>{p.title ?? 'Ingrediente'}</h3>
            <ul>
              {p.list.map((l) => (
                <li key={l}>{joined(l)}</li>
              ))}
            </ul>
          </React.Fragment>
        ))}
      </div>
      <div className="prose">
        <h3>Preparare</h3>
        <Paragraphs text={steps} />
        {product && (
          <p className="note">
            <Md>{product}</Md>
          </p>
        )}
      </div>
    </div>
  </article>
)
