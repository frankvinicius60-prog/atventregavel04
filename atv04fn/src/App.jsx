import { useEffect, useState } from 'react'
import Formulario from './components/Formulario'
import Lista from './components/Lista'
import Cronometro from './components/Cronometro'

export default function App() {
  // Lifting state up: o estado da lista mora no pai, e os filhos só recebem props.
  const [tarefas, setTarefas] = useState([])

  const pendentes = tarefas.filter((t) => !t.concluida).length

  // Efeito colateral: atualizar o título da aba do navegador sempre que "pendentes" mudar.
  useEffect(() => {
    document.title =
      pendentes === 0
        ? 'Nenhuma tarefa pendente'
        : `${pendentes} ${pendentes === 1 ? 'tarefa pendente' : 'tarefas pendentes'}`
  }, [pendentes])

  // Eventos sobem: o filho chama essas funções e o pai atualiza o estado.
  function adicionarTarefa(texto) {
    setTarefas((atuais) => [...atuais, { id: crypto.randomUUID(), texto, concluida: false }])
  }

  function alternarTarefa(id) {
    setTarefas((atuais) => atuais.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t)))
  }

  function removerTarefa(id) {
    setTarefas((atuais) => atuais.filter((t) => t.id !== id))
  }

  return (
    <div className="min-h-screen bg-mist font-sans text-ink">
      <main className="mx-auto max-w-xl px-5 py-10">
        <header className="mb-6">
          <h1 className="font-display text-4xl font-bold tracking-tight">Gerenciador de Tarefas</h1>
          <p className="mt-2 text-ink/70" data-testid="resumo">
            {pendentes} de {tarefas.length} {tarefas.length === 1 ? 'tarefa pendente' : 'tarefas pendentes'}
          </p>
        </header>

        <Formulario onAdicionar={adicionarTarefa} />
        <Lista tarefas={tarefas} onAlternar={alternarTarefa} onRemover={removerTarefa} />
        <Cronometro />
      </main>
    </div>
  )
}
