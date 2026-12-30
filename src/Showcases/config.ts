import SudokuCard from "./Sudoku"
import JigsawSudokuCard from "./Jigsaw-Sudoku"
import FutoshikiCard from "./Futoshiki"
import WordokuCard from "./Wordoku"
import QueensCard from "./Queens"
import NonogramCard from "./Nonogram"
import TrainTracksCard from "./Train-Tracks"
import CirclesAndTrianglesCard from "./CirclesAndTriangles"

import type { Example } from "../Types/types"

const examples: Example[] = [{
  title: 'Sudoku',
  description: 'A Sudoku is a well known puzzle where the numbers 1 to 9 need to placed in a grid.',
  rules: [
    'Rows: Each of the 9 horizontal rows must contain the numbers 1-9 with no repeats.',
    'Columns: Each of the 9 vertical columns must contain the numbers 1-9 with no repeats.',
    '3x3 Boxes: Each of the nine 3x3 subgrids (outlined by bold lines) must contain the numbers 1-9 with no repeats.',
    'Pre-filled Clues: You cannot change the starting numbers already placed in the grid.',
  ],
  component: SudokuCard
}, {
  title: 'Jigsaw Sudoku',
  description: `A Sudoku puzzle with a twist.`,
  rules: [
    'Same as a sudoku, but instead of the boxes being 3x3, the boxes are shaped differently.',
  ],
  component: JigsawSudokuCard
}, {
  title: 'Futoshiki',
  description: `A Sudoku-like puzzle, with inequality constraints.`,
  rules: [
    'Rows: Each of the horizontal rows must contain the numbers 1-n (n being the number of rows) with no repeats.',
    'Columns: Each of the 9 vertical columns must contain the numbers 1-n (n being the number of rows) with no repeats.',
    'Inequalities: The inequality constraints must be honored, such that one must be higher or lower than its neighbor',
    'Pre-filled Clues: You cannot change the starting numbers already placed in the grid.',
  ],
  component: FutoshikiCard
}, {
  title: 'Wordoku',
  description: `A Sudoku-like puzzle, with letters.`,
  rules: [
    'Rows: Each of the horizontal rows must contain the letters A-N (N being the nth letter of the alphabet equal to the number rows) with no repeats.',
    'Columns: Each of the 9 vertical columns must contain the letter A-N (N being the nth letter of the alphabet equal to the number rows) with no repeats.',
    'Adjacent cells: Two cells with the same letter cannot touch, not even diagonally.',
    'Pre-filled Clues: You cannot change the starting letters already placed in the grid.',
  ],
  component: WordokuCard
}, {
  title: 'Queens',
  description: `The famous chess puzzle.`,
  rules: [
    'Rows: Each row must contain exactly one queen.',
    'Columns: Each column must contain exactly one queen.',
    'Diagonals: Each diagonal must contain at most one queen.',
  ],
  component: QueensCard
}, {
  title: 'Nonogram',
  description: `Series of black squares. How hard can it be?`,
  rules: [
    'Rows: Each row must contain the given series of successive number of filled suquares.',
    'Columns: Each column must contain the given series of successive number of filled suquares.',
  ],
  component: NonogramCard
}, {
  title: 'Train Tracks',
  description: `Choo! Choo!`,
  rules: [
    'Rows: Each row must contain the exact number of tracks.',
    'Columns: Each row must contain the exact number of tracks.',
    'Track types: Only straight and 90 degrees turn pieces can be used.',
    'Track: The track needs to be one a continuous path.',
    'Pre-filled Clues: You cannot change the tracks already placed in the grid.',
  ],
  component: TrainTracksCard
}, {
  title: 'Circles and Triangles',
  description: `A place for everything and everything in its place.`,
  rules: [
    'Area: Each area needs to have exactly one circle and one triangle.',
    'Adjacent cells: Two cells with the same symbol cannot touch, not even diagonally.',
    'Pre-filled Clues: You cannot change the tracks already placed in the grid.',
  ],
  component: CirclesAndTrianglesCard
}]

export default examples