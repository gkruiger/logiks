import { Engine } from '../engine.ts'
import { 
  Table, 
  Tracks,
  type InputConstraintTable
} from '../table.ts'

class LineSweeper {

  constructor(hints: (number | undefined)[][]) {
    
    const rows = hints.length
    const columns = hints[0].length

    const emptyCell = ' '
    const domain = Tracks.map(t => t.symbol)
    const tracks = domain.filter(t => t !== emptyCell)

    const data = hints.map(row => row.map(cel => Number.isInteger(cel) ? emptyCell : undefined))

    let tableConstraints: InputConstraintTable[] = []
    for(let r=0; r<rows; r++) {
      for(let c=0; c<columns; c++) {
        const filledCells = hints[r][c]
        if(filledCells !== undefined) {
          tableConstraints.push({
            type: 'filledAdjacentCells',
            symbols: tracks,
            filledCells: filledCells,
            row: r,
            column: c
          })
        }
      }
    }

    tableConstraints.push({type: 'singleClosedLoop'})

    let engine = new Engine()

    const table = new Table({
      engine: engine,
      data: data,
      domain: domain, 
      inputConstraintsTable: tableConstraints
    })

    engine.solve(true)

    table.printTable()

    return table.getSolution()
  }
}

if(true) {
  const lineSweeper = new LineSweeper([
    [ , 3,  ,  , 1,  ,  ,  , 3,],
    [ ,  ,  ,  ,  ,  ,  ,  ,  ,],
    [ ,  ,  ,  ,  ,  ,  ,  ,  ,],
    [3,  ,  ,  ,  , 7,  ,  , 5,],
    [ ,  , 6,  ,  ,  ,  ,  ,  ,],
    [ ,  ,  ,  , 7,  ,  ,  ,  ,],
    [ ,  , 7,  ,  ,  , 8,  ,  ,],
    [ ,  ,  ,  ,  ,  ,  ,  ,  ,],
    [2,  , 3,  ,  , 4,  ,  , 3,]
  ])
} else {
  const lineSweeper = new LineSweeper([
    [ ,  ,  ,],
    [ , 8,  ,],
    [ ,  ,  ,],
  ])
}

/*

┌─────────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│ (index) │ 0   │ 1   │ 2   │ 3   │ 4   │ 5   │ 6   │ 7   │ 8   │
├─────────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ 0       │ ' ' │ ' ' │ ' ' │ ' ' │ ' ' │ ' ' │ '╔' │ '╗' │ ' ' │
│ 1       │ '╔' │ '═' │ '═' │ '╗' │ ' ' │ ' ' │ '║' │ '╚' │ '╗' │
│ 2       │ '╚' │ '╗' │ ' ' │ '╚' │ '═' │ '═' │ '╝' │ '╔' │ '╝' │
│ 3       │ ' ' │ '╚' │ '═' │ '═' │ '╗' │ ' ' │ ' ' │ '║' │ ' ' │
│ 4       │ ' ' │ ' ' │ ' ' │ '╔' │ '╚' │ '═' │ '╗' │ '╚' │ '╗' │
│ 5       │ '╔' │ '═' │ '═' │ '╗' │ ' ' │ '╔' │ '╝' │ '╔' │ '╝' │
│ 6       │ '║' │ ' ' │ ' ' │ '╚' │ '═' │ '╝' │ ' ' │ '╚' │ '╗' │
│ 7       │ '╚' │ '═' │ '═' │ '═' │ '═' │ '═' │ '╗' │ '╔' │ '╝' │
│ 8       │ ' ' │ ' ' │ ' ' │ ' ' │ ' ' │ ' ' │ '╚' │ '╝' │ ' ' │
└─────────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘


*/