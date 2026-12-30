import { Sudoku } from "../../examples/sudoku.ts"
import { forwardRef, useImperativeHandle, useState } from "react"

import type { PuzzleHandle, PuzzleProps } from "../Types/types.ts"

const SudokuCard = forwardRef<PuzzleHandle, PuzzleProps>((props, ref) => {
  const { onSolvedChange } = props

  const hints = [
    [ ,  ,  , 1,  , 2,  ,  ,  ,],
    [ , 6,  ,  ,  ,  ,  , 7,  ,],
    [ ,  , 8,  ,  ,  , 9,  ,  ,],
    [4,  ,  ,  ,  ,  ,  ,  , 3,],
    [ , 5,  ,  ,  , 7,  ,  ,  ,],
    [2,  ,  ,  , 8,  ,  ,  , 1,],
    [ ,  , 9,  ,  ,  , 8,  , 5,],
    [ , 7,  ,  ,  ,  ,  , 6,  ,],
    [ ,  ,  , 3,  , 4,  ,  ,  ,]
  ]

  const [solution, setSolution] = useState(hints)

  useImperativeHandle(ref, () => ({
    solve() {
      const solution = Sudoku(hints)
      setSolution(solution)
      onSolvedChange(true)
    },
    reset() {
      setSolution(hints)
      onSolvedChange(false)
    }
  }))

  return (
    <table style={{borderCollapse: 'collapse', borderSpacing: 0}}>
      <tbody>
        {solution.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {Array.from(row).map((_column, columIndex) => (
              <td key={rowIndex.toString() + columIndex.toString()} style={{
                border: 'solid thin', 
                height: '30px',
                width: '30px',
                textAlign: 'center',
                padding: 0,
                borderLeft: columIndex % 3 == 0 ? '3px solid black' : '1px solid black',
                borderRight: columIndex % 3 == 2 ? '3px solid black' : '1px solid black',
                borderTop: rowIndex % 3 == 0 ? '3px solid black' : '1px solid black',
                borderBottom: rowIndex % 3 == 2 ? '3px solid black' : '1px solid black',
                backgroundColor: hints[rowIndex][columIndex] == undefined ? '#eee' : '#bbb'
              }}>
                {solution[rowIndex][columIndex]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
})

export default SudokuCard
