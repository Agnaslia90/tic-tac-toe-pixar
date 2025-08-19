
import { Square } from "./Square"
import type { Winner } from "../constants"

export interface GameFinalState {
    winner: Winner
    resetGame: () => void
}

 export const WinnerModal = ({ winner, resetGame }: GameFinalState) => {
    if (winner === null) return null

	const winnerText = winner === false ? 'Empate' : 'Ganó:'

	return (
		<section className='winner'>
			<div className='text'>
				<h2>{winnerText}</h2>

				<header className='win'>
					{winner && <Square>
						<img src={winner} alt='winner'/>
						</Square>}
				</header>

				<footer>
					<button onClick={resetGame}>Jugar de nuevo</button>
				</footer>
			</div>
		</section>
	)
 }