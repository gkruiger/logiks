import { Nonogram } from "../../examples/nonogram.ts"
import { forwardRef, useImperativeHandle, useState } from "react"

import type { PuzzleHandle, PuzzleProps } from "../Types/types.ts"

const NonogramCard = forwardRef<PuzzleHandle, PuzzleProps>((props, ref) => {
  const { onSolvedChange } = props

  const rowHints = [
    [ 1, 2, 1 ],
    [ 1, 1 ],
    [ 1, 1, 2 ],
    [ 3, 1, 1, 2 ],
    [ 2, 2, 4 ],
    [ 1, 1, 1, 1 ],
    [ 1, 2, 1, 1 ],
    [ 2, 1, 3 ],
    [ 9 ],
    [ 1, 1, 2]
  ]
  const columnHints = [ 
    [ 2, 2, 1 ],
    [ 4, 2 ],
    [ 2, 1, 1 ],
    [ 5 ],
    [ 1, 2, 1, 1 ],
    [ 1, 1, 1 ],
    [ 2, 4 ],
    [ 1, 2, 2 ],
    [ 3, 3 ],
    [ 6, 2 ],
  ]

  const maxRowHintsLength = Math.max(...rowHints.map(r => r.length))
  const maxColumnHintsLength = Math.max(...columnHints.map(r => r.length))

  const emptyBoard = [...Array(rowHints.length + maxRowHintsLength)].map(_e => Array(columnHints.length + maxColumnHintsLength).fill(undefined))
  for(let r=0; r<rowHints.length; r++) {
    for(let c=0; c<rowHints[r].length; c++) {
      emptyBoard[r + maxRowHintsLength][c + maxColumnHintsLength - rowHints[r].length] = rowHints[r][c]
    }
  }
  for(let r=0; r<columnHints.length; r++) {
    for(let c=0; c<columnHints[r].length; c++) {
      emptyBoard[c + maxRowHintsLength - columnHints[r].length][r + maxColumnHintsLength] = columnHints[r][c]
    }
  }

  const [solution, setSolution] = useState(emptyBoard)

  useImperativeHandle(ref, () => ({
    solve() {
      const solution = Nonogram(rowHints, columnHints)
      
      setSolution(prevSolution => {
        const newSolution = JSON.parse(JSON.stringify(prevSolution))

        for(let r=0; r<solution.length; r++) {
          for(let c=0; c<solution[r].length; c++) {
            newSolution[r + maxRowHintsLength][c + maxColumnHintsLength] = solution[r][c]
          }
        }
        return newSolution
      })   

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
                height: '30px',
                width: '30px',
                textAlign: 'center',
                padding: 0,
                borderRight: rowIndex > maxColumnHintsLength-1 && columIndex > maxColumnHintsLength-2 ? '1px solid black' : '',
                borderBottom: rowIndex > maxColumnHintsLength-2 && columIndex > maxColumnHintsLength-1 ? '1px solid black' : '', 
                backgroundColor: solution[rowIndex][columIndex] == 'X' ? '#000' : '#ffffff00'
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

export default NonogramCard
