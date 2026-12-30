import { Queens } from "../../examples/queens.ts"
import { forwardRef, useImperativeHandle, useState } from "react"

import type { PuzzleHandle, PuzzleProps } from "../Types/types.ts"

const QueensCard = forwardRef<PuzzleHandle, PuzzleProps>((props, ref) => {
  const { onSolvedChange } = props

  const numberOfQueens = 9
  const emptyBoard = [...Array(numberOfQueens)].map(_e => Array(numberOfQueens).fill(undefined))

  const [solution, setSolution] = useState(emptyBoard)

  useImperativeHandle(ref, () => ({
    solve() {
      const solution = Queens(numberOfQueens)
      setSolution(solution)
      onSolvedChange(true)
    },
    reset() {
      setSolution(emptyBoard)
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
                border: '1px solid black', 
                height: '30px',
                width: '30px',
                textAlign: 'center',
                padding: 0,
              }}>
                {solution[rowIndex][columIndex] == 'Q' ? '♕' : ' '}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
})

export default QueensCard
