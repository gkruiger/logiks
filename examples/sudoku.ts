import { Engine } from '../engine.ts'
import { 
  Table, 
  type InputConstraintTable, 
  type InputConstraintRow, 
  type InputConstraintColumn 
} from '../table.ts'

export function Sudoku(data: (number | undefined)[][], groups?: number[][]) {

  let engine = new Engine()

  const rows = data.length
  const columns = rows

  const domain = Array.from({ length: rows }, (value, index) => index + 1)

  let rowConstraints: InputConstraintRow[] = [{type: 'distinctValues'}]

  let columnConstraints: InputConstraintColumn[] = [{type: 'distinctValues'}]

  const defaultGroups = [
    [1, 1, 1, 2, 2, 2, 3, 3, 3 ],
    [1, 1, 1, 2, 2, 2, 3, 3, 3 ],
    [1, 1, 1, 2, 2, 2, 3, 3, 3 ],
    [4, 4, 4, 5, 5, 5, 6, 6, 6 ],
    [4, 4, 4, 5, 5, 5, 6, 6, 6 ],
    [4, 4, 4, 5, 5, 5, 6, 6, 6 ],
    [7, 7, 7, 8, 8, 8, 9, 9, 9 ],
    [7, 7, 7, 8, 8, 8, 9, 9, 9 ],
    [7, 7, 7, 8, 8, 8, 9, 9, 9 ],
  ]
  if(groups === undefined) groups = defaultGroups
  
  let tableConstraints: InputConstraintTable[] = []

  const groupIDs = [...new Set(groups.flat())]   
  for(const groupID of groupIDs) {
    let groupVariables:{row: number, column: number}[] = []
    for(let r=0; r<rows; r++) {
      for(let c=0; c<columns; c++) {
        if(groups[r][c] == groupID) {
          groupVariables.push({row: r, column: c})
        }
      }
    }
    tableConstraints.push({type: 'distinctValuesForSpecificCells', cels: groupVariables})
  }

  const table = new Table({
    engine: engine,
    data: data,
    domain: domain, 
    inputConstraintsRow: rowConstraints,
    inputConstraintsColumn: columnConstraints,
    inputConstraintsTable: tableConstraints
  })

  engine.solve()

  return table.getSolution()
}