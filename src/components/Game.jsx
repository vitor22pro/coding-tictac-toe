import { useState } from 'react'
import Board from './Board.jsx'
import { calculateWinner, isDraw } from '../utils/calculateWinner.js'

const tabuleiroVazio = () => Array(9).fill(null)

export default function Game() {
  const [history, setHistory] = useState([tabuleiroVazio()])
  const [currentMove, setCurrentMove] = useState(0)
  const xIsNext = currentMove % 2 === 0
  const currentSquares = history[currentMove]

  function handlePlay(nextSquares) {
    // Se o jogador voltou no tempo, descarta o "futuro" antes de continuar.
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares]
    setHistory(nextHistory)
    setCurrentMove(nextHistory.length - 1)
  }

  function jumpTo(move) {
    setCurrentMove(move)
  }

  function reiniciar() {
    setHistory([tabuleiroVazio()])
    setCurrentMove(0)
  }

  const resultado = calculateWinner(currentSquares)
  let status
  if (resultado) status = `Vencedor: ${resultado.vencedor}`
  else if (isDraw(currentSquares)) status = 'Empate!'
  else status = `Próximo jogador: ${xIsNext ? 'X' : 'O'}`

  const moves = history.map((_, move) => (
    <li key={move}>
      <button
        type="button"
        className="link-btn"
        onClick={() => jumpTo(move)}
        aria-current={move === currentMove ? 'step' : undefined}
      >
        {move === 0 ? 'Ir para o início' : `Ir para a jogada #${move}`}
      </button>
    </li>
  ))

  return (
    <main className="game">
      <h1>Tic-Tac-Toe</h1>
      <p className="status" role="status" aria-live="polite">
        {status}
      </p>
      <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      <button type="button" className="reset" onClick={reiniciar}>
        Reiniciar jogo
      </button>
      <section className="history" aria-label="Histórico de jogadas">
        <h2>Histórico</h2>
        <ol>{moves}</ol>
      </section>
    </main>
  )
}
