// Todas as linhas, colunas e diagonais que dão vitória.
export const LINHAS_VENCEDORAS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

// Retorna { vencedor: 'X' | 'O', linha: [a, b, c] } ou null se ninguém venceu.
export function calculateWinner(squares) {
  for (const [a, b, c] of LINHAS_VENCEDORAS) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { vencedor: squares[a], linha: [a, b, c] }
    }
  }
  return null
}

// Empate: tabuleiro cheio e sem vencedor.
export function isDraw(squares) {
  return !calculateWinner(squares) && squares.every((s) => s !== null)
}
