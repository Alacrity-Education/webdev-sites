/** What the company asks for in a transport enquiry, in the order of its own form. */
const fields = ['Punct de încărcare', 'Punct de descărcare', 'Greutate', 'Volum, în m³ sau metri liniari', 'Tip de camion solicitat', 'Data de încărcare', 'Data de livrare', 'Contact: nume, firmă, telefon, fax, e-⁠mail']

export const OrderDetails = () => (
  <ul className="fields">{fields.map((f) => <li key={f}>{f}</li>)}</ul>
)
export const orderMail = `mailto:transport@labirintcom.ro?subject=${encodeURIComponent('Precomandă transport')}&body=${encodeURIComponent(fields.map((f) => `${f.replace('\u2060', '')}: `).join('\r\n'))}`
