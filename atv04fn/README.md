# Gerenciador de Tarefas (atv04fn)

Esse é o meu projeto da atividade 04. É um gerenciador de tarefas em React onde os componentes compartilham estado usando *lifting state up*, e onde eu uso `useEffect` pra atualizar o título da aba e pra fazer um cronômetro.

## Como rodar

```bash
npm install
npm run dev
```

Pra rodar os testes: `npm test`

## O que eu fiz

**Parte 1 (lifting state up):** a lista de tarefas ficaria dentro de um componente filho, mas aí o outro filho não conseguiria usar. Então eu subi o estado `tarefas` pro componente pai (`App`) e passei pros filhos por props. Assim os dois componentes irmãos usam a mesma informação.

**Parte 2 (mini projeto):**
- `App` (pai): guarda o estado da lista e as funções que mexem nela (adicionar, marcar como concluída, remover).
- `Formulario` (filho 1): recebe a função `onAdicionar` por props. Quando envio o formulário, ele chama essa função e o pai atualiza a lista. Também validei pra não aceitar tarefa vazia.
- `Lista` (filho 2): recebe o array `tarefas` por props e mostra na tela, com checkbox e botão de remover.
- `useEffect`: toda vez que o número de tarefas pendentes muda, ele atualiza o título da aba do navegador (ex: "3 tarefas pendentes").

**Parte 3 (desafio):** no componente `Cronometro` fiz um `useEffect` com `setInterval` que conta os segundos em que a página está aberta. No `return` do effect eu chamo `clearInterval`, pra limpar o timer quando o componente sai da tela.

## Parte 4 – Reflexão

**O que acontece se omitirmos o array de dependências do `useEffect`?**

Se eu não colocar o array, o effect roda depois de toda renderização do componente, não só quando algo específico muda. Isso é ruim porque, por exemplo, no caso do título da aba ele ia atualizar sem necessidade em qualquer renderização. Pior ainda no cronômetro: o `setInterval` ia ser criado de novo (e o cleanup ia rodar) a cada renderização, e como o `setSegundos` causa uma renderização nova a cada segundo, ficava recriando o timer toda hora. E se o effect fizesse um `setState` sem controle, poderia até virar um loop infinito. Com `[]` o effect roda só uma vez, quando o componente aparece, e com `[pendentes]` ele roda só quando `pendentes` muda, que foi o que eu usei no título.

**Como funciona o fluxo de dados no lifting state up?**

A ideia que eu entendi é "dados descem, eventos sobem". O estado fica no componente pai, que é o ancestral comum dos componentes que precisam dele. O pai passa os dados pra baixo pelos filhos usando props (a `Lista` recebe o array `tarefas`). Quando um filho precisa mudar alguma coisa, ele não mexe no estado direto, porque props são só leitura. Em vez disso ele chama uma função que o pai mandou também por props (o `Formulario` chama `onAdicionar`). O pai executa essa função, atualiza o estado, e o React renderiza de novo o pai e os filhos com o dado novo. Assim existe uma única fonte de verdade e os componentes irmãos não ficam com informações diferentes.

## Arquivos

- `src/App.jsx`: componente pai, com o estado e o `useEffect` do título
- `src/components/Formulario.jsx`: filho 1
- `src/components/Lista.jsx`: filho 2
- `src/components/Cronometro.jsx`: `setInterval` com cleanup
- `src/App.test.jsx`: testes que eu fiz pra conferir tudo
