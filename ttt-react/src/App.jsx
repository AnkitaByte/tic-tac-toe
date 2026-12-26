import { useMemo, useState } from 'react'
import './App.css'

const WIN_PATTERNS = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
]

const initialState = {
  board: Array(9).fill(''),
  xIsNext: true,
  winner: null,
  winningLine: null,
  isDraw: false,
  scores: { X: 0, O: 0, draws: 0 },
}

function calculateWinner(board) {
  for (const line of WIN_PATTERNS) {
    const [a, b, c] = line
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line }
    }
  }
  return null
}

function App() {
  const [board, setBoard] = useState(initialState.board)
  const [xIsNext, setXIsNext] = useState(initialState.xIsNext)
  const [winner, setWinner] = useState(initialState.winner)
  const [winningLine, setWinningLine] = useState(initialState.winningLine)
  const [isDraw, setIsDraw] = useState(initialState.isDraw)
  const [scores, setScores] = useState(initialState.scores)

  const gameOver = winner !== null || isDraw

  const status = useMemo(() => {
    if (winner) return `${winner} wins!`
    if (isDraw) return "It's a draw!"
    return `${xIsNext ? 'X' : 'O'} plays next`
  }, [winner, isDraw, xIsNext])

  const handleClick = (index) => {
    if (board[index] || gameOver) return

    const nextBoard = [...board]
    nextBoard[index] = xIsNext ? 'X' : 'O'
    const result = calculateWinner(nextBoard)
    const draw = !result && nextBoard.every(Boolean)

    setBoard(nextBoard)
    setXIsNext(!xIsNext)

    if (result) {
      setWinner(result.winner)
      setWinningLine(result.line)
      setScores((s) => ({ ...s, [result.winner]: s[result.winner] + 1 }))
    } else if (draw) {
      setIsDraw(true)
      setScores((s) => ({ ...s, draws: s.draws + 1 }))
    }
  }

  const resetGame = () => {
    setBoard(initialState.board)
    setXIsNext(initialState.xIsNext)
    setWinner(initialState.winner)
    setWinningLine(initialState.winningLine)
    setIsDraw(initialState.isDraw)
  }

  const resetScores = () => setScores(initialState.scores)

  return (
    <main>
      <h1>
        Tic<span>-</span>Tac<span>-</span>Toe
      </h1>

      <p className={`turn ${gameOver ? 'turn-draw' : xIsNext ? 'turn-x' : 'turn-o'}`}>
        {status}
      </p>

      <div className="scoreboard">
        <span className="score score-x">X — {scores.X}</span>
        <span className="score score-draws">Draws — {scores.draws}</span>
        <span className="score score-o">O — {scores.O}</span>
      </div>

      <div className="game">
        {board.map((value, index) => {
          const isWinning = winningLine?.includes(index)
          return (
            <button
              key={index}
              className={`box ${value ? `mark-${value.toLowerCase()}` : ''} ${isWinning ? 'win' : ''}`}
              onClick={() => handleClick(index)}
              disabled={gameOver || Boolean(value)}
              aria-label={`Cell ${index + 1}${value ? `, ${value}` : ''}`}
            >
              {value}
            </button>
          )
        })}
      </div>

      <div className="controls">
        <button className="btn" onClick={resetGame}>
          {gameOver ? 'Play Again' : 'Reset Game'}
        </button>
        <button className="btn btn-ghost" onClick={resetScores}>
          Reset Scores
        </button>
      </div>
    </main>
  )
}

export default App
