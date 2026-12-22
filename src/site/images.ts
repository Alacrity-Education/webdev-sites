import manifest from '@content/images.json'

export type ImageName = keyof typeof manifest
export const images = manifest as Record<
  ImageName,
  { widths: number[]; width: number; height: number; alt: { ro: string; hu: string }; source: string }
>
