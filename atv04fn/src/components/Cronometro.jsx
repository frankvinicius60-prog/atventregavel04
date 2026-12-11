import { useEffect, useState } from 'react'

function formatar(total) {
  const min = String(Math.floor(total / 60)).padStart(2, '0')
  const seg = String(total % 60).padStart(2, '0')
  return `${min}:${seg}`
}

export default function Cronometro() {
  const [segundos, setSegundos] = useState(0)

  // Parte 3: setInterval conta o tempo com a página aberta.
  useEffect(() => {
    const id = setInterval(() => setSegundos((s) => s + 1), 1000)
    // cleanup: limpa o timer quando o componente sai da tela (evita vazamento de memória)
    return () => clearInterval(id)
  }, [])

  return (
    <p className="mt-8 text-center text-sm text-ink/60">
      Tempo com a página aberta: <span className="font-semibold tabular-nums" data-testid="tempo">{formatar(segundos)}</span>
    </p>
  )
}
