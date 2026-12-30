import { TrainTrack} from "../../examples/train_tracks.ts"
import { forwardRef, useImperativeHandle, useState } from "react"

import type { PuzzleHandle, PuzzleProps } from "../Types/types.ts"

const TrainTracksCard = forwardRef<PuzzleHandle, PuzzleProps>((props, ref) => {
  const { onSolvedChange } = props

  const boardHints = [
    [   ,   ,   ,   ,   ,   ,   ,   ,],
    [   ,   ,'╚',   ,   ,   ,   ,   ,],
    [   ,   ,   ,   ,   ,'╗',   ,   ,],
    ['╝',   ,   ,   ,   ,   ,   ,   ,],
    [   ,   ,   ,'═','╗',   ,   ,   ,],
    [   ,   ,   ,   ,   ,'╗',   ,   ,],
    [   ,   ,   ,   ,'═',   ,   ,   ,],
    [   ,   ,'╔',   ,   ,   ,   ,   ,],
  ]
  const rowHints = [2, 7, 7, 8, 6, 6, 7, 6]
  const columnHints = [3, 7, 8, 7, 7, 6, 7, 4]

  const emptyBoard = [...Array(rowHints.length + 1)].map(_e => Array(columnHints.length + 1).fill(undefined))
  for(let r=0; r<rowHints.length; r++) {
    emptyBoard[r + 1][0] = rowHints[r]
  }
  for(let c=0; c<columnHints.length; c++) {
    emptyBoard[0][c + 1] = columnHints[c]
  }
  for(let r=0; r<boardHints.length; r++) {
    for(let c=0; c<boardHints[r].length; c++) {
      emptyBoard[r + 1][c + 1] = boardHints[r][c]
    }
  }

  const [solution, setSolution] = useState(emptyBoard)

  useImperativeHandle(ref, () => ({
    solve() {
      const solution = TrainTrack(boardHints, rowHints, columnHints)
      
      setSolution(prevSolution => {
        const newSolution = JSON.parse(JSON.stringify(prevSolution))

        for(let r=0; r<solution.length; r++) {
          for(let c=0; c<solution[r].length; c++) {
            newSolution[r + 1][c + 1] = solution[r][c]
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
                borderRight: rowIndex > 0 ? '1px solid black' : '',
                borderBottom: columIndex > 0 ? '1px solid black' : '',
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

export default TrainTracksCard
