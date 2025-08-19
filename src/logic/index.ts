import type { Board } from '../constants'
import { TURN } from '../constants';

export interface GameState {
	board: Board,
	turn: TURN,
}
export const saveToLocalStorage = ({ board, turn }: GameState) => {
	window.localStorage.setItem('board', JSON.stringify(board))
	window.localStorage.setItem('turn', turn)
}

export const removeFromLocalStorage = () => {
	window.localStorage.removeItem('board')
	window.localStorage.removeItem('turn')
}