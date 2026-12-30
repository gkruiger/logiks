import { Sudoku } from "../../examples/sudoku.ts"
import { forwardRef, useImperativeHandle, useState } from "react"

import type { PuzzleHandle, PuzzleProps } from "../Types/types.ts"

const JigsawSudokuCard = forwardRef<PuzzleHandle, PuzzleProps>((props, ref) => {
  const { onSolvedChange } = props

  const hints = [
    [ , 7, 4, 9,  ,  , 3,  ,  ,],
    [8,  , 6, 4, 5, 7,  , 2,  ,],
    [ ,  ,  , 8,  ,  , 7,  , 4,],
    [ , 8,  , 7,  ,  ,  ,  ,  ,],
    [ ,  ,  ,  ,  , 8,  , 1,  ,],
    [9,  ,  ,  ,  , 4, 6,  ,  ,],
    [ , 3,  , 1, 8, 9, 2,  ,  ,],
    [ ,  , 7,  , 6, 1,  ,  ,  ,],
    [ ,  ,  , 2, 4, 3,  ,  ,  ,]
  ]
  
  const groups = [
    [1, 1, 1, 1, 1, 2, 2, 3, 3 ],
    [1, 1, 4, 4, 4, 2, 2, 3, 3 ],
    [1, 1, 4, 4, 4, 2, 3, 3, 3 ],
    [5, 5, 4, 4, 4, 2, 2, 3, 3 ],
    [5, 5, 5, 5, 5, 2, 2, 7, 7 ],
    [6, 6, 6, 5, 5, 8, 8, 7, 7 ],
    [6, 6, 9, 9, 9, 8, 8, 7, 7 ],
    [6, 6, 9, 9, 9, 8, 7, 7, 7 ],
    [6, 6, 9, 9, 9, 8, 8, 8, 8 ],
  ]

  const [solution, setSolution] = useState(hints)

  useImperativeHandle(ref, () => ({
    solve() {
      const solution = Sudoku(hints, groups)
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
                borderLeft: columIndex == 0 || groups[rowIndex][columIndex] != groups[rowIndex][columIndex-1] ? '3px solid black' : '1px solid black',
                borderRight: columIndex == hints.length-1 || groups[rowIndex][columIndex] != groups[rowIndex][columIndex+1]? '3px solid black' : '1px solid black',
                borderTop: rowIndex == 0 || groups[rowIndex][columIndex] != groups[rowIndex-1][columIndex] ? '3px solid black' : '1px solid black',
                borderBottom: rowIndex == hints.length-1 || groups[rowIndex][columIndex] != groups[rowIndex+1][columIndex] ? '3px solid black' : '1px solid black',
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

export default JigsawSudokuCard
