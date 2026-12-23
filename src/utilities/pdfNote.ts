/** "PDF din 2007, 8 pagini, 1,3 MB" */
export const pdfNote = ({ pages, bytes }: { pages: number; bytes: number }) =>
  `PDF din 2007, ${pages} pagini, ${bytes > 950_000 ? `${(bytes / 1e6).toFixed(1).replace('.', ',')} MB` : `${Math.round(bytes / 1000)} kB`}`
