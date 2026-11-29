import Square from './Square.jsx'
import { calculateWinner } from '../utils/calculateWinner.js'

export default function Board({ xIsNext, squares, onPlay }) {
  const resultado = calculateWinner(squares)

  function handleClick(i) {
    // Ignora jogada em posição ocupada ou depois de haver vencedor.
    if (squares[i] || resultado) return
    const next = squares.slice() // nunca altera o estado diretamente
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board" role="group" aria-label="Tabuleiro">
      {squares.map((value, i) => (
        <Square
          key={i}
          indice={i}
          value={value}
          destaque={resultado?.linha.includes(i)}
          onSquareClick={() => handleClick(i)}
        />
      ))}
    </div>
  )
}
