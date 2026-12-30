import { Wordoku } from "../../examples/wordoku.ts"
import { forwardRef, useImperativeHandle, useState } from "react"

import type { PuzzleHandle, PuzzleProps } from "../Types/types.ts"

const WordokuCard = forwardRef<PuzzleHandle, PuzzleProps>((props, ref) => {
  const { onSolvedChange } = props

  const hints = [
    [   , 'A', 'H',    ,    , 'G', 'B',    ,],
    ['B', 'D',    ,    ,    ,    , 'A', 'F',],
    ['A',    ,    ,    ,    ,    ,    , 'H',],
    [   ,    ,    , 'E', 'H',    ,    ,    ,],
    [   ,    ,    , 'B', 'A',    ,    ,    ,],
    ['E',    ,    ,    ,    ,    ,    , 'G',],
    ['F', 'G',    ,    ,    ,    , 'D', 'C',],
    [   , 'H', 'F',    ,    , 'C', 'E',    ,]
  ]

  const [solution, setSolution] = useState(hints)

  useImperativeHandle(ref, () => ({
    solve() {
      const solution = Wordoku(hints)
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
                border: '1px solid black', 
                height: '30px',
                width: '30px',
                textAlign: 'center',
                padding: 0,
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

export default WordokuCard
