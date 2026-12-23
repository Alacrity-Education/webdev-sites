export type Service = { id: string; name: string; line?: string; missing?: string }
/** The five services of the official menu, in its order. */
export const services: Service[] = [
  { id: 'transport-intern', name: 'Transport intern', line: 'Acoperim rutele interne și transportăm mărfuri către destinații din România.' },
  { id: 'transport-international', name: 'Transport internațional', line: 'Oferim soluții de transport rutier către orice destinație europeană.' },
  { id: 'transport-agabaritic', name: 'Transport agabaritic', line: 'Transportăm utilaje grele și alte încărcături agabaritice.' },
  { id: 'insotire', name: 'Însoțire transporturi agabaritice', missing: 'ce cuprinde însoțirea și în ce țări este disponibilă.' },
  { id: 'autorizatii', name: 'Autorizații transporturi', missing: 'pentru ce transporturi și țări se obțin autorizațiile, ce date sunt necesare și cât durează.' },
]
