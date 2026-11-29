export default function Square({ value, onSquareClick, destaque, indice }) {
  const classes = ['square']
  if (value) classes.push(value === 'X' ? 'square--x' : 'square--o')
  if (destaque) classes.push('square--win')

  return (
    <button
      type="button"
      className={classes.join(' ')}
      onClick={onSquareClick}
      aria-label={`Posição ${indice + 1}: ${value ?? 'vazia'}`}
    >
      {value}
    </button>
  )
}
