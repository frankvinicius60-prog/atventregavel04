export default function Lista({ tarefas, onAlternar, onRemover }) {
  if (tarefas.length === 0) {
    return (
      <p className="rounded-2xl border-2 border-dashed border-ink/30 bg-white p-6 text-center text-ink/70">
        Nenhuma tarefa ainda. Adicione a primeira acima.
      </p>
    )
  }

  return (
    <ul className="space-y-2">
      {tarefas.map((t) => (
        <li key={t.id} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
          <input
            id={`t-${t.id}`}
            type="checkbox"
            checked={t.concluida}
            onChange={() => onAlternar(t.id)}
            className="h-5 w-5 accent-moss"
          />
          <label htmlFor={`t-${t.id}`} className={`flex-1 ${t.concluida ? 'text-ink/50 line-through' : ''}`}>
            {t.texto}
          </label>
          <button
            type="button"
            onClick={() => onRemover(t.id)}
            aria-label={`Remover ${t.texto}`}
            className="rounded-lg px-3 py-1 text-sm font-semibold text-signal hover:bg-signal/10 focus-visible:ring-4 focus-visible:ring-signal/30"
          >
            Remover
          </button>
        </li>
      ))}
    </ul>
  )
}
