import { CirclesAndTriangles } from "../../examples/circles_and_triangles.ts"
import { forwardRef, useImperativeHandle, useState } from "react"

import type { PuzzleHandle, PuzzleProps } from "../Types/types.ts"

const CirclesAndTrianglesCard = forwardRef<PuzzleHandle, PuzzleProps>((props, ref) => {
  const { onSolvedChange } = props

  const hints = [
    [   ,    ,    ,    ,    ,    , '▲',],
    [   ,    ,    ,    ,    ,    ,    ,],
    [   ,    ,    ,    ,    ,    ,    ,],
    ['▲',    ,    ,    ,    ,    , '⬤',],
    [   ,    , '▲',    ,    ,    ,    ,],
    [   , '⬤',    ,    ,    ,    ,    ,],
    [   ,    ,    ,    ,    ,    ,    ,],
    [   ,    ,    ,    ,    ,    ,    ,]
  ]
  
  const groups = [
    [  1,  1,  2,  3,  3,  3,  3 ],
    [  1,  1,  2,  2,  2,  4,  4 ],
    [  5,  5,  5,  5,  4,  4,  6 ],
    [  7,  7,  7,  8,  6,  6,  6 ],
    [  7,  9,  9,  8,  8, 10, 10 ],
    [  9,  9, 12,  8, 10, 10, 14 ],
    [ 11, 11, 12, 13, 13, 14, 14 ],
    [ 11, 11, 12, 12, 13, 13, 14 ],
  ]

  const [solution, setSolution] = useState(hints)

  useImperativeHandle(ref, () => ({
    solve() {
      const solution = CirclesAndTriangles(hints, groups)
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

export default CirclesAndTrianglesCard
