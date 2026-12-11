import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import Cronometro from './components/Cronometro'

async function adicionar(texto) {
  await userEvent.type(screen.getByLabelText(/nova tarefa/i), texto)
  await userEvent.click(screen.getByRole('button', { name: 'Adicionar' }))
}

test('Formulario (filho 1) adiciona e Lista (filho 2) mostra via estado do pai', async () => {
  render(<App />)
  expect(screen.getByText(/nenhuma tarefa ainda/i)).toBeInTheDocument()
  await adicionar('Estudar React')
  expect(screen.getByText('Estudar React')).toBeInTheDocument()
  expect(screen.getByLabelText(/nova tarefa/i)).toHaveValue('')
})

test('validação: não adiciona tarefa vazia', async () => {
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: 'Adicionar' }))
  expect(screen.getByRole('alert')).toHaveTextContent(/escreva o nome/i)
  expect(screen.getByText(/nenhuma tarefa ainda/i)).toBeInTheDocument()
})

test('useEffect atualiza o título da aba com as pendentes', async () => {
  render(<App />)
  expect(document.title).toBe('Nenhuma tarefa pendente')
  await adicionar('A')
  expect(document.title).toBe('1 tarefa pendente')
  await adicionar('B')
  await adicionar('C')
  expect(document.title).toBe('3 tarefas pendentes')
  await userEvent.click(screen.getByRole('checkbox', { name: 'A' }))
  expect(document.title).toBe('2 tarefas pendentes')
})

test('remover tarefa atualiza lista, resumo e título', async () => {
  render(<App />)
  await adicionar('A')
  await userEvent.click(screen.getByRole('button', { name: /remover a/i }))
  expect(screen.queryByText('A')).not.toBeInTheDocument()
  expect(document.title).toBe('Nenhuma tarefa pendente')
})

describe('Cronometro', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  test('conta os segundos com setInterval', () => {
    render(<Cronometro />)
    expect(screen.getByTestId('tempo')).toHaveTextContent('00:00')
    act(() => vi.advanceTimersByTime(65000))
    expect(screen.getByTestId('tempo')).toHaveTextContent('01:05')
  })

  test('cleanup limpa o timer ao desmontar', () => {
    const spy = vi.spyOn(globalThis, 'clearInterval')
    const { unmount } = render(<Cronometro />)
    unmount()
    expect(spy).toHaveBeenCalled()
    expect(vi.getTimerCount()).toBe(0)
  })
})
