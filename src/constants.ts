import MikeSvg from "./assets/mike.svg"
import SullivanSvg from "./assets/sullivan.svg"

export const TURN = {
	Mike: MikeSvg,
	Sullivan: SullivanSvg,
  } as const

export type TURN = typeof TURN[keyof typeof TURN]

export type Board = (TURN | null)[]

export type Winner = TURN | false | null

export const WINNING_COMBINATIONS: number[][]= [
	[0, 1, 2],
	[3, 4, 5],
	[6, 7, 8],
	[0, 3, 6],
	[1, 4, 7],
	[2, 5, 8],
	[0, 4, 8],
	[2, 4, 6],
]