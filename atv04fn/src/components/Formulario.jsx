import { useState } from 'react'

export default function Formulario({ onAdicionar }) {
  // Esse estado é só do formulário (o texto que está sendo digitado), então fica aqui.
  const [texto, setTexto] = useState('')
  const [erro, setErro] = useState('')

  function handleSubmit(evento) {
    evento.preventDefault()
    const limpo = texto.trim()
    if (!limpo) {
      setErro('Escreva o nome da tarefa antes de adicionar.')
      return
    }
    onAdicionar(limpo) // evento sobe pro pai
    setTexto('')
    setErro('')
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mb-2">
      <div className="flex gap-2">
        <label htmlFor="tarefa" className="sr-only">
          Nova tarefa
        </label>
        <input
          id="tarefa"
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Ex.: estudar useEffect"
          aria-invalid={Boolean(erro)}
          className="min-w-0 flex-1 rounded-lg border-2 border-ink/20 bg-white px-4 py-3 outline-none focus:border-ink focus-visible:ring-4 focus-visible:ring-ink/15"
        />
        <button
          type="submit"
          className="rounded-lg bg-ink px-5 py-3 font-semibold text-white hover:bg-ink/85 focus-visible:ring-4 focus-visible:ring-ink/30"
        >
          Adicionar
        </button>
      </div>
      <p role={erro ? 'alert' : undefined} className="mt-2 min-h-6 text-sm font-medium text-signal">
        {erro}
      </p>
    </form>
  )
}
