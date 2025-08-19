import { useState } from 'react'
import './App.css'

import { Square } from './components/Square'
import { TURN } from './constants'
import type { Board, Winner } from './constants'
import { checkWinnerFrom, checkEndGame } from './logic/board'
import { WinnerModal } from './components/WinnerModal.tsx'
import { removeFromLocalStorage, saveToLocalStorage } from './logic/index'

function App() {

  const [board, setBoard] = useState<Board>(() => {
    const boardFromLocalStorage = window.localStorage.getItem('board')
    if (boardFromLocalStorage) {
      return JSON.parse(boardFromLocalStorage)
    }
    return (Array(9).fill(null))
  })

  const [turn, setTurn] = useState(() => {
    const turnFromLocalStorage = window.localStorage.getItem('turn')
    if (turnFromLocalStorage) {
      return turnFromLocalStorage
    }
     return TURN.Mike
  })

  const [winner, setWinner] = useState<Winner>(null)


  const updateBoard = (index: number) => {
    if (board[index] || winner) return

    const newBoard = [...board]
    newBoard[index] = turn
    setBoard(newBoard)

    const newTurn = turn === TURN.Mike ? TURN.Sullivan : TURN.Mike
    setTurn(newTurn)

    saveToLocalStorage({
      board: newBoard,
      turn: newTurn,
    })

    const newWinner = checkWinnerFrom(newBoard)
    if (newWinner) {
      setWinner(newWinner)
    } else if (checkEndGame(newBoard)) {
      setWinner(false)
    }
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setTurn(TURN.Mike)
    setWinner(null)

    removeFromLocalStorage()
  }

  return (
    <main className='board'>
      <h1>Tic Tac Toe Pixar</h1>
      <button onClick={resetGame} className='button'>Reset del juego</button>
      <section className='game'>
        {board.map((_, index) => {
          return (
            <Square key={index} index={index} updateBoard={updateBoard}>
              {board[index] && <img src={board[index]} alt='Mike' />}
            </Square>
          )
        })}
      </section>

      <section className='turn'>
        <Square isSelected={turn === TURN.Mike}>
          <img src={TURN.Mike} alt='Mike' />
        </Square>
        <Square isSelected={turn === TURN.Sullivan}>
          {<img src={TURN.Sullivan} alt='Sullivan' />}
        </Square>
      </section>

      <WinnerModal winner={winner} resetGame={resetGame} />

    </main>
  )
}

export default App
