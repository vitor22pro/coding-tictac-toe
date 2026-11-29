import { test } from 'node:test'
import assert from 'node:assert/strict'
import { calculateWinner, isDraw } from './calculateWinner.js'

const vazio = () => Array(9).fill(null)

test('tabuleiro vazio não tem vencedor nem empate', () => {
  assert.equal(calculateWinner(vazio()), null)
  assert.equal(isDraw(vazio()), false)
})

test('detecta vitória em linha, coluna e diagonal', () => {
  const linha = vazio(); [0, 1, 2].forEach((i) => (linha[i] = 'X'))
  const coluna = vazio(); [1, 4, 7].forEach((i) => (coluna[i] = 'O'))
  const diag = vazio(); [2, 4, 6].forEach((i) => (diag[i] = 'X'))
  assert.deepEqual(calculateWinner(linha), { vencedor: 'X', linha: [0, 1, 2] })
  assert.deepEqual(calculateWinner(coluna), { vencedor: 'O', linha: [1, 4, 7] })
  assert.deepEqual(calculateWinner(diag), { vencedor: 'X', linha: [2, 4, 6] })
})

test('detecta empate', () => {
  const empate = ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X']
  assert.equal(calculateWinner(empate), null)
  assert.equal(isDraw(empate), true)
})

test('vitória na última jogada não é empate', () => {
  const cheio = ['X', 'O', 'X', 'O', 'X', 'O', 'O', 'X', 'X']
  assert.equal(calculateWinner(cheio).vencedor, 'X')
  assert.equal(isDraw(cheio), false)
})
