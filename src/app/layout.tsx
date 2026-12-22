/**
 * Passes through: <html> comes from each language's own layout (shell.tsx), so
 * lang is right on both. It has to exist, or Next exports its built-in English
 * 404 page instead of not-found.tsx next to it.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children
}
