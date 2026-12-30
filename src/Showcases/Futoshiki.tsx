import { forwardRef, useImperativeHandle, useState } from "react"

import type { PuzzleHandle, PuzzleProps } from "../Types/types.ts"

import { Futoshiki } from '../../examples/futoshiki.ts'

const FutoshikiCard = forwardRef<PuzzleHandle, PuzzleProps>((props, ref) => {
  const { onSolvedChange } = props

  const hints = [
    [ ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ',' ' ],
    [ ' ', ' ', ' ', ' ', ' ', ' ', 'v', ' ',' ' ],
    [ ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ',' ' ],
    [ ' ', ' ', ' ', ' ', ' ', ' ', 'v', ' ',' ' ],
    [ ' ', ' ', ' ', '<', '3', ' ', ' ', ' ',' ' ],
    [ ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ',' ' ],
    [ ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ',' ' ],
    [ ' ', ' ', ' ', ' ', 'v', ' ', ' ', ' ','v' ],
    [ ' ', '>', ' ', '>', ' ', '>', ' ', ' ',' ' ],
  ]

  const [solution, setSolution] = useState(hints)

  useImperativeHandle(ref, () => ({
    solve() {
      const solutionOnlyNumbers = Futoshiki(hints)
      const solutionWithHints = JSON.parse(JSON.stringify(hints))

      for(let r=0; r<solutionWithHints.length; r++) {
        for(let c=0; c<solutionWithHints[r].length; c++) {
          if(r % 2 == 0 && c % 2 == 0) {
            if(hints[r][c] == ' ') {
              solutionWithHints[r][c] = solutionOnlyNumbers[r / 2][c / 2]
            }
          }
        }
      }

      setSolution(solutionWithHints)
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
            {Array.from(row).map((_column, columnIndex) => (
              <td key={rowIndex.toString() + columnIndex.toString()} style={{
                border: 'solid thin', 
                height: rowIndex % 2 == 0 ? '30px' : '23px',
                width: columnIndex % 2 == 0 ? '30px' : '23px',
                textAlign: 'center',
                padding: 0,
                borderLeft: columnIndex % 2 == 0 && rowIndex % 2 == 0 ? '1px solid black' : 'none',
                borderRight: columnIndex % 2 == 0 && rowIndex % 2 == 0 ? '1px solid black' : 'none',
                borderTop: columnIndex % 2 == 0 && rowIndex % 2 == 0 ? '1px solid black' : 'none',
                borderBottom: columnIndex % 2 == 0 && rowIndex % 2 == 0 ? '1px solid black' : 'none',
                backgroundColor: columnIndex % 2 == 0 && rowIndex % 2 == 0 && hints[rowIndex][columnIndex] !== ' ' ? '#bbb' : 'rgba(0, 0, 0, 0)'
              }}>
                {solution[rowIndex][columnIndex]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
})

export default FutoshikiCard
