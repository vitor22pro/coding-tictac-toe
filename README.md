# Tic-Tac-Toe em React

## Descrição
Jogo da velha (Tic-Tac-Toe) para dois jogadores, desenvolvido em React a partir do tutorial estudado na disciplina de Coding. O objetivo do projeto é revisar componentes, props, estado, elevação de estado (*lifting state up*), imutabilidade e o fluxo de trabalho em equipe com Git/GitHub.

Recursos: tabuleiro com nove posições, alternância entre X e O, bloqueio de jogada em posição ocupada, identificação de vitória (com destaque da linha vencedora), identificação de empate, indicação do próximo jogador, histórico de jogadas e botão **Reiniciar jogo**.

## Tecnologias
- React 18 e JavaScript (JSX)
- Vite (servidor de desenvolvimento e build)
- Node.js `node --test` (testes automatizados da lógica de vitória e empate)
- Git e GitHub

## Como executar
Requisitos: Node.js 18 ou superior e npm.

```bash
git clone (https://github.com/vitor22pro/coding-tictac-toe.git)
cd coding-tictac-toe
npm install
npm run dev      # abre o jogo em http://localhost:5173
npm test         # executa os testes da lógica do jogo em outro terminal
```

## Como jogar
1. O jogador **X** começa; clique em uma posição vazia para jogar.
2. Os jogadores se alternam entre X e O. Posições ocupadas não podem ser sobrescritas.
3. Vence quem completar uma linha, coluna ou diagonal. Após a vitória, não são aceitas novas jogadas.
4. Se o tabuleiro encher sem vencedor, o jogo indica **Empate!**.
5. **Reiniciar jogo** limpa o tabuleiro; o histórico permite voltar a jogadas anteriores.

## Estrutura do código
```
src/
  components/  Game.jsx (estado, histórico, status) · Board.jsx · Square.jsx
  utils/       calculateWinner.js (+ testes)
  main.jsx · styles.css
```

## Equipe
<!-- PREENCHER com os nomes reais. Mínimo: 1 Scrum Master, 2 Desenvolvedores, 2 Testadores. -->
| Integrante | Papel | Contribuições |
|------------|-------|---------------|
| Vitor Alves| Scrum Master | coordenação e documentação |
| Lucas Jaques | Desenvolvedor |desenvolveu boa parte do projeto|
| João Pedro | Desenvolvedor | desenvolveu parte do projeto|
| Rodrigo Santana | Testador | teste |
| Anderson Matias | Testador | teste |

## Processo Git
<!-- Ajustar para refletir o que a equipe realmente fez. -->
- `main` contém a versão estável; ninguém envia código direto para ela.
- Cada tarefa é feita em uma branch própria (ex.: `revisao-tabuleiro`, `corrige-empate`).
- Alterações entram na `main` por Pull Request, revisado por um integrante diferente do autor.
- Commits pequenos, com mensagens descritivas (ex.: "Corrige bloqueio de jogada em posição ocupada").
- `node_modules` não é versionado (ver `.gitignore`).

## Testes
Os testes manuais abaixo devem ser executados pelos testadores. 

| Teste | Cenário / Resultado esperado | Resultado | Observações |
|-------|------------------------------|-----------|-------------|
| T01 | Abrir o jogo: tabuleiro e informações exibidos | feito | |
| T02 | Realizar uma jogada: marca aparece na posição | feito | |
| T03 | Jogadas alternadas entre X e O | feito | |
| T04 | Posição ocupada não é sobrescrita | feito | |
| T05 | Sequência vencedora identifica o vencedor | feito | |
| T06 | Após a vitória, não permite novas jogadas | feito | |
| T07 | Reiniciar volta ao estado inicial | feito | |
| T08 | Empate identificado corretamente | feito | |
| T09 | Atualizar a página: abre sem erros | feito | |

Testes automatizados (`npm test`, `src/utils/calculateWinner.test.js`): 4 testes (tabuleiro vazio, vitória em linha/coluna/diagonal, empate, vitória na última jogada).

**Defeitos encontrados:** _nenhum registrado até agora_ (descrever problema, passos para reproduzir e se foi corrigido).

## Capturas de tela
<img width="629" height="374" alt="image" src="https://github.com/user-attachments/assets/4e49e8e7-5cc3-48d5-9951-baea292f6b81" />,  <img width="827" height="425" alt="image" src="https://github.com/user-attachments/assets/03639904-1144-4761-b59d-c931793f8f84" />

