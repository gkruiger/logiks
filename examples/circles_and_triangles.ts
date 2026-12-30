import { Engine } from '../engine.ts'
import { 
  Table, 
  type InputConstraintTable, 
} from '../table.ts'

export function CirclesAndTriangles(data: (string | undefined)[][], groups: number[][]) {

  let engine = new Engine()

  const rows = data.length
  const columns = data[0].length

  const circle = '●'
  const triangle = '▲'
  const empty = ' '

  const domain = [empty, circle, triangle]
  
  let tableConstraints: InputConstraintTable[] = [{type: 'adjacentCellsDifferentForSymbols', symbols: [circle, triangle]}]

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
    tableConstraints.push({type: 'symbolCount', cels: groupVariables, symbol: circle, count: 1})
    tableConstraints.push({type: 'symbolCount', cels: groupVariables, symbol: triangle, count: 1})
  }

  const table = new Table({
    engine: engine,
    data: data,
    domain: domain, 
    inputConstraintsTable: tableConstraints
  })
  engine.solve(true)

  return table.getSolution()
}