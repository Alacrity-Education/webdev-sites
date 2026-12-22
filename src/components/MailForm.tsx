'use client'

/** Formularul nu trimite nimic pe server: deschide mesajul în programul de e-mail al vizitatorului. */
export function MailForm({ to }: { to: string }) {
  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault()
        const f = new FormData(e.currentTarget)
        const body = `${f.get('mesaj')}\n\n${f.get('nume')}`
        window.location.href = `mailto:${to}?subject=${encodeURIComponent('Mesaj de la ' + f.get('nume'))}&body=${encodeURIComponent(body)}`
      }}
    >
      <label>
        Nume
        <input name="nume" autoComplete="name" required />
      </label>
      <label>
        Mesaj
        <textarea name="mesaj" rows={6} required />
      </label>
      <button type="submit" className="btn">Continuă în e-mail</button>
      <p className="note">Mesajul se deschide în programul dumneavoastră de e-mail, de unde îl trimiteți.</p>
    </form>
  )
}
