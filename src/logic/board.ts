import { WINNING_COMBINATIONS } from "../constants"
import type { Board, TURN } from "../constants"

export const checkWinnerFrom = (boardToCheck: Board): TURN | null => {
	for (const combo of WINNING_COMBINATIONS) {
		const [a, b, c] = combo
		if (boardToCheck[a] && boardToCheck[a] === boardToCheck[b] && boardToCheck[a] === boardToCheck[c]) {
			return boardToCheck[a]
		}
	}
	return null
}

export const checkEndGame = (newBoard: Board): boolean => {
	return newBoard.every((square) => square !== null)
}