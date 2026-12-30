import { type Domain, Engine, type Variable } from './engine.ts'
import { DistinctValuesConstraint } from './constraints/distinctValuesConstraint.ts'
import { DistinctValuesForSymbolsConstraint } from './constraints/distinctValuesForSymbolsConstraint.ts'
import { GreaterThanConstraint } from './constraints/greaterThanConstraint.ts'
import { LessThanConstraint } from './constraints/lessThanConstraint.ts'
import { RunLengthConstraint } from './constraints/runLengthConstraint.ts'
import { SymbolsCountConstraint } from './constraints/symbolsCountConstraint.ts'
import { MaxSymbolsCountConstraint } from './constraints/maxSymbolsCountConstraint.ts'
import { type LookupTable, AttributesAreEqualConstraint } from './constraints/attributesAreEqualConstraint.ts'
import { AbstractConstraint, type ApplyForVariableResponse } from './abstractConstraint.ts'

import { ConstraintForTwoVariables } from './test.ts'

export type InputConstraintRow =
  | { type: 'distinctValues'}
  | { type: 'runLengths', symbol: string, runLengths: number[], row: number }
  | { type: 'filledCells', symbols: string[], filledCells: number, row: number }

export type InputConstraintColumn =
  | { type: 'distinctValues'}
  | { type: 'runLengths', symbol: string, runLengths: number[], column: number }
  | { type: 'filledCells', symbols: string[], filledCells: number, column: number }
  
export type InputConstraintDiagonalDown =
  | { type: 'maxFilledCells', symbols: string[], maxFilledCells: number, diagonal: number }

export type InputConstraintDiagonalUp =
  | { type: 'maxFilledCells', symbols: string[], maxFilledCells: number, diagonal: number }

export type InputConstraintTable = 
  | { type: 'distinctValuesForTheWholeTable'}
  | { type: 'distinctValuesForSpecificCells', cels: {row: number, column: number}[]}
  | { type: 'adjacentCellsDifferent' }
  | { type: 'adjacentCellsDifferentForSymbols', symbols: string[] }
  | { type: 'greaterThan', celA: {row: number, column: number}, celB: {row: number, column: number} }
  | { type: 'lessThan', celA: {row: number, column: number}, celB: {row: number, column: number} }
  | { type: 'connectedTracks' }
  | { type: 'singleClosedLoop' }
  | { type: 'filledAdjacentCells', symbols: string[], filledCells: number, row: number, column: number }
  | { type: 'symbolCount', cels: {row: number, column: number}[], symbol: string, count: number}

export type Track = {symbol: string, north: boolean, east: boolean, south: boolean, west: boolean}

export const Tracks: Track[] = [
  {symbol: '═', north: false, east: true, south: false, west: true},
  {symbol: '║', north: true, east: false, south: true, west: false},
  {symbol: '╔', north: false, east: true, south: true, west: false},
  {symbol: '╗', north: false, east: false, south: true, west: true},
  {symbol: '╚', north: true, east: true, south: false, west: false},
  {symbol: '╝', north: true, east: false, south: false, west: true},
  {symbol: ' ', north: false, east: false, south: false, west: false},
]

export const tracksLookupTable: LookupTable = Tracks.flatMap(track => [
  {variable: track.symbol, attribute: 'north', value: track.north},
  {variable: track.symbol, attribute: 'east', value: track.east},
  {variable: track.symbol, attribute: 'south', value: track.south},
  {variable: track.symbol, attribute: 'west', value: track.west}
])

const connections = [
  { name: 'north', otherCell: { x: 0, y: -1 }, nameOtherConnection: 'south'},
  { name: 'east', otherCell: { x: 1, y: 0 }, nameOtherConnection: 'west'}, 
  { name: 'south', otherCell: { x: 0, y: 1 }, nameOtherConnection: 'north'}, 
  { name: 'west', otherCell: { x: -1, y: 0 }, nameOtherConnection: 'east'} 
]

export class Table {

  engine: Engine
  rows: number
  columns: number 

  constructor(input: {
    engine: Engine,
    data: any[][],
    domain: Domain,
    inputConstraintsRow?: InputConstraintRow[],
    inputConstraintsColumn?: InputConstraintColumn[],
    inputConstraintsDiagonalDown?: InputConstraintDiagonalDown[],
    inputConstraintsDiagonalUp?: InputConstraintDiagonalUp[],
    inputConstraintsTable?: InputConstraintTable[],
  }) {
    this.engine = input.engine

    this.rows = input.data.length
    this.columns = input.data[0].length

    this.addCellsAsVariables(input.data, input.domain)

    if(input.inputConstraintsRow) this.addRowConstraints(input.inputConstraintsRow)
    if(input.inputConstraintsColumn) this.addColumnConstraints(input.inputConstraintsColumn)
    if(input.inputConstraintsDiagonalDown) this.addDiagonalDownConstraints(input.inputConstraintsDiagonalDown)
    if(input.inputConstraintsDiagonalUp) this.addDiagonalUpConstraints(input.inputConstraintsDiagonalUp)
    if(input.inputConstraintsTable) this.addinputConstraintsTables(input.inputConstraintsTable)
  }

  private addCellsAsVariables(data: any[][], domain: Domain): void {
    for(let r=0; r<this.rows; r++) {
      for(let c=0; c<this.columns; c++) {
        const valueForCell = data[r][c]
        const domainForCell = valueForCell == undefined ? domain : [valueForCell] 
        this.engine.addVariable({
          name: `R${r}C${c}`, 
          domain: domainForCell,
          attributes: [{name: 'row', value: r}, {name: 'column', value: c}]
        })
      }
    }
  }

  private getVariableNameForCell(row: number, column: number): string {
    
    const variable = this.engine.variables.find(v => 
      v.attributes?.some(a => a.name == 'row' && a.value == row) &&
      v.attributes?.some(a => a.name == 'column' && a.value == column)
    )

    if(variable == undefined) throw Error(`Can't find variable based on row and column number.`)

    return variable.name
  }

  private addRowConstraints(inputConstraintsRow: InputConstraintRow[]): void {
    for(const inputConstraintRow of inputConstraintsRow) {
      if(inputConstraintRow.type === 'distinctValues') {
        for(let r=0; r<this.rows; r++) {
          
          if(false) {
            let groupVariables = []
            for(let c=0; c<this.columns; c++) {
              groupVariables.push(
                this.getVariableNameForCell(r, c)
              )
            }

            this.engine.addConstraint(
              new DistinctValuesConstraint(groupVariables)
            )
          } else {

            const notEqual = (a: any, b: any) => a != b

            for(let c1=0; c1<this.columns; c1++) {
              for(let c2=c1+1; c2<this.columns; c2++) {
                this.engine.addConstraint(new ConstraintForTwoVariables(
                  this.getVariableNameForCell(r, c1), 
                  this.getVariableNameForCell(r, c2), 
                  notEqual
                ))
              }
            }
          }
        }
      } else if(inputConstraintRow.type === 'runLengths') {
        let groupVariables = []
        for(let column=0; column<this.columns; column++) {
          groupVariables.push(
            this.getVariableNameForCell(inputConstraintRow.row, column)
          )
        }
        this.engine.addConstraint(
          new RunLengthConstraint(
            groupVariables, 
            inputConstraintRow.symbol, 
            inputConstraintRow.runLengths
          )
        )
      } else if(inputConstraintRow.type === 'filledCells') {
        let groupVariables = []
        for(let column=0; column<this.columns; column++) {
          groupVariables.push(
            this.getVariableNameForCell(inputConstraintRow.row, column)
          )
        }
        this.engine.addConstraint(
          new SymbolsCountConstraint(
            groupVariables,
            inputConstraintRow.symbols,
            inputConstraintRow.filledCells, 
          )
        )
      } else {
        throw new Error('Row constraint type not supported.')
      }
    }
  }

  private addColumnConstraints(inputConstraintsColumn: InputConstraintColumn[]): void {
    for(const inputConstraintColumn of inputConstraintsColumn) {
      if(inputConstraintColumn.type == 'distinctValues') {
        for(let c=0; c<this.columns; c++) {
          let groupVariables = []
          for(let r=0; r<this.rows; r++) {
            groupVariables.push(
              this.getVariableNameForCell(r, c)
            )
          }
          this.engine.addConstraint(
            new DistinctValuesConstraint(groupVariables)
          )
        }
      } else if(inputConstraintColumn.type === 'runLengths') {
        let groupVariables = []
        for(let row=0; row<this.rows; row++) {
          groupVariables.push(
            this.getVariableNameForCell(row, inputConstraintColumn.column)
          )
        }
        this.engine.addConstraint(
          new RunLengthConstraint(
            groupVariables, 
            inputConstraintColumn.symbol, 
            inputConstraintColumn.runLengths
          )
        )
      } else if(inputConstraintColumn.type === 'filledCells') {
        let groupVariables = []
        for(let row=0; row<this.rows; row++) {
          groupVariables.push(
            this.getVariableNameForCell(row, inputConstraintColumn.column)
          )
        }
        this.engine.addConstraint(
          new SymbolsCountConstraint(
            groupVariables,
            inputConstraintColumn.symbols,
            inputConstraintColumn.filledCells, 
          )
        )
      } else {
        throw new Error('Column constraint type not supported.')
      }
    }
  }

  private addDiagonalDownConstraints(inputCOnstraintsDiagonalDown: InputConstraintDiagonalDown[]): void {
    for(const inputCOnstraintDiagonalDown of inputCOnstraintsDiagonalDown) {
      if(inputCOnstraintDiagonalDown.type == 'maxFilledCells') {
        let position = {
          row: 0,
          column: 0
        }

        position.row += inputCOnstraintDiagonalDown.diagonal
        
        if(position.row > this.rows - 1) {
          position.column = position.row - (this.rows - 1)
          position.row = this.rows - 1
        }

        let groupVariables = []
        do {
          groupVariables.push(
            this.getVariableNameForCell(position.row, position.column)
          )
          position.row -= 1,
          position.column += 1
        } while (position.row >= 0 && position.column < this.columns)
        
        this.engine.addConstraint(
          new MaxSymbolsCountConstraint(
            groupVariables,
            inputCOnstraintDiagonalDown.symbols,
            inputCOnstraintDiagonalDown.maxFilledCells, 
          )
        )
      } else {
        throw new Error('Diagonal constraint type not supported.')
      }
    }
  }

  private addDiagonalUpConstraints(inputCOnstraintsDiagonalUp: InputConstraintDiagonalUp[]): void {
    for(const inputCOnstraintDiagonalUp of inputCOnstraintsDiagonalUp) {
      if(inputCOnstraintDiagonalUp.type == 'maxFilledCells') {
        let position = {
          row: this.rows - 1,
          column: 0
        }

        position.row -= inputCOnstraintDiagonalUp.diagonal
        
        if(position.row < 0) {
          position.column += -position.row
          position.row = 0
        }

        let groupVariables = []
        do {
          groupVariables.push(
            this.getVariableNameForCell(position.row, position.column)
          )
          position.row += 1,
          position.column += 1
        } while (position.row < this.rows && position.column < this.columns)
        
        this.engine.addConstraint(
          new MaxSymbolsCountConstraint(
            groupVariables,
            inputCOnstraintDiagonalUp.symbols,
            inputCOnstraintDiagonalUp.maxFilledCells, 
          )
        )
      } else {
        throw new Error('Diagonal constraint type not supported.')
      }
    }
  }

  private addinputConstraintsTables(inputCOnstraintsTable: InputConstraintTable[]): void {
    for(const inputConstraintsTable of inputCOnstraintsTable) {
      if(inputConstraintsTable.type == 'adjacentCellsDifferent') {
        for(let r=0; r<this.rows; r++) {
          for(let c=0; c<this.columns; c++) {
            let variableA = this.getVariableNameForCell(r, c)
            let adjacentCells = this.getAdjacentCells(r, c)
            for(const adjecentCell of adjacentCells) {
              const groupVariables = [
                variableA, 
                this.getVariableNameForCell(adjecentCell.row, adjecentCell.column)
              ]
              this.engine.addConstraint(
                new DistinctValuesConstraint(groupVariables)
              )
            }
          }
        }
      } else if(inputConstraintsTable.type == 'adjacentCellsDifferentForSymbols') {
        for(let r=0; r<this.rows; r++) {
          for(let c=0; c<this.columns; c++) {
            let variableA = this.getVariableNameForCell(r, c)
            let adjacentCells = this.getAdjacentCells(r, c)
            for(const adjecentCell of adjacentCells) {
              const groupVariables = [
                variableA, 
                this.getVariableNameForCell(adjecentCell.row, adjecentCell.column)
              ]
              this.engine.addConstraint(
                new DistinctValuesForSymbolsConstraint(groupVariables, inputConstraintsTable.symbols)
              )
            }
          }
        } 
      } else if(inputConstraintsTable.type == 'distinctValuesForTheWholeTable') {
        let allTableVariables: string[] = []

        for(let r=0; r<this.rows; r++) {
          for(let c=0; c<this.columns; c++) {
            allTableVariables.push(
              this.getVariableNameForCell(r, c)
            )
          }
        } 
        /*
        this.engine.addConstraint({type: 'distinctValues', variables: allTableVariables})
        */
      } else if(inputConstraintsTable.type == 'distinctValuesForSpecificCells') {
        let groupVariables: string[] = []

        for(const cel of inputConstraintsTable.cels) {
          groupVariables.push(
            this.getVariableNameForCell(cel.row, cel.column)
          )
        }
        this.engine.addConstraint(
          new DistinctValuesConstraint(groupVariables)
        )
      } else if(inputConstraintsTable.type == 'greaterThan') {
        const variableA = this.getVariableNameForCell(inputConstraintsTable.celA.row, inputConstraintsTable.celA.column)
        const variableB = this.getVariableNameForCell(inputConstraintsTable.celB.row, inputConstraintsTable.celB.column)
        this.engine.addConstraint(
          new GreaterThanConstraint(variableA, variableB)
        )
      } else if(inputConstraintsTable.type == 'lessThan') {
        const variableA = this.getVariableNameForCell(inputConstraintsTable.celA.row, inputConstraintsTable.celA.column)
        const variableB = this.getVariableNameForCell(inputConstraintsTable.celB.row, inputConstraintsTable.celB.column)
        this.engine.addConstraint(
          new LessThanConstraint(variableA, variableB)
        )
      } else if(inputConstraintsTable.type == 'connectedTracks' ) {
        for(let r=0; r<this.rows; r++) {
          for(let c=0; c<this.columns; c++) {
            
            // Make sure two adjacent tracks match (either both connect, of both don't)
            for(const connection of connections) {
              const rowForVariableB = r + connection.otherCell.y
              const columnForVariableB = c + connection.otherCell.x
              const bIsOutSideTable = this.cellIsOutsideTable(rowForVariableB, columnForVariableB)
              
              if(bIsOutSideTable) continue

              const variableA = this.getVariableNameForCell(r, c)
              const attributeA = connection.name
              const variableB = this.getVariableNameForCell(rowForVariableB, columnForVariableB)
              const attributeB = connection.nameOtherConnection

              if(variableA === variableB) throw new Error('!!')

              this.engine.addConstraint(
                new AttributesAreEqualConstraint(
                  variableA,
                  attributeA,
                  variableB,
                  attributeB,
                  tracksLookupTable
                )
              )
            }

            // At the edges, filter tracks leaving the table, unless already given
            let variable = this.getVariableNameForCell(r, c)
            const domain = this.engine.getDomain(variable)
            const isGiven = domain.length == 1
            
            if(!isGiven) {
              if(r==0) {
                const domain = this.engine.getDomain(variable)
                const filteredDomain = domain.filter(d => {
                  const track = Tracks.find(track => track.symbol == d)
                  if(track == undefined) throw new Error('Huh!?')
                  return !track.north
                })
                this.engine.setDomain(variable, filteredDomain)
              }
              if(c==0) {
                const domain = this.engine.getDomain(variable)
                const filteredDomain = domain.filter(d => {
                  const track = Tracks.find(track => track.symbol == d)
                  if(track == undefined) throw new Error('Huh!?')
                  return !track.west
                })
                this.engine.setDomain(variable, filteredDomain)
              }
              if(r==this.rows-1) {
                const domain = this.engine.getDomain(variable)
                const filteredDomain = domain.filter(d => {
                  const track = Tracks.find(track => track.symbol == d)
                  if(track == undefined) throw new Error('Huh!?')
                  return !track.south
                })
                this.engine.setDomain(variable, filteredDomain)
              }
              if(c==this.columns-1) {
                const domain = this.engine.getDomain(variable)
                const filteredDomain = domain.filter(d => {
                  const track = Tracks.find(track => track.symbol == d)
                  if(track == undefined) throw new Error('Huh!?')
                  return !track.east
                })
                this.engine.setDomain(variable, filteredDomain)
              }
            }
          }
        }
      } else if(inputConstraintsTable.type == 'singleClosedLoop' ) {
        for(let r=0; r<this.rows; r++) {
          for(let c=0; c<this.columns; c++) {
            
            // Make sure two adjacent tracks match (either both connect, of both don't)
            for(const connection of connections) {
              const rowForVariableB = r + connection.otherCell.y
              const columnForVariableB = c + connection.otherCell.x
              const bIsOutSideTable = this.cellIsOutsideTable(rowForVariableB, columnForVariableB)
              
              if(bIsOutSideTable) continue

              const variableA = this.getVariableNameForCell(r, c)
              const attributeA = connection.name
              const variableB = this.getVariableNameForCell(rowForVariableB, columnForVariableB)
              const attributeB = connection.nameOtherConnection

              if(variableA === variableB) throw new Error('!!')

              this.engine.addConstraint(
                new AttributesAreEqualConstraint(
                  variableA,
                  attributeA,
                  variableB,
                  attributeB,
                  tracksLookupTable
                )
              )
            }

            // At the edges, filter tracks leaving the table, unless already given
            let variable = this.getVariableNameForCell(r, c)
            const domain = this.engine.getDomain(variable)
            const isGiven = domain.length == 1
            
            if(!isGiven) {
              if(r==0) {
                const domain = this.engine.getDomain(variable)
                const filteredDomain = domain.filter(d => {
                  const track = Tracks.find(track => track.symbol == d)
                  if(track == undefined) throw new Error('Huh!?')
                  return !track.north
                })
                this.engine.setDomain(variable, filteredDomain)
              }
              if(c==0) {
                const domain = this.engine.getDomain(variable)
                const filteredDomain = domain.filter(d => {
                  const track = Tracks.find(track => track.symbol == d)
                  if(track == undefined) throw new Error('Huh!?')
                  return !track.west
                })
                this.engine.setDomain(variable, filteredDomain)
              }
              if(r==this.rows-1) {
                const domain = this.engine.getDomain(variable)
                const filteredDomain = domain.filter(d => {
                  const track = Tracks.find(track => track.symbol == d)
                  if(track == undefined) throw new Error('Huh!?')
                  return !track.south
                })
                this.engine.setDomain(variable, filteredDomain)
              }
              if(c==this.columns-1) {
                const domain = this.engine.getDomain(variable)
                const filteredDomain = domain.filter(d => {
                  const track = Tracks.find(track => track.symbol == d)
                  if(track == undefined) throw new Error('Huh!?')
                  return !track.east
                })
                this.engine.setDomain(variable, filteredDomain)
              }
            }
          }
        }

        // Make sure there is only 1 loop
        this.engine.addConstraint(
          new SingleClosedLoopConstraint(this.rows, this.columns, this.getVariableNameForCell)
        )
      } else if(inputConstraintsTable.type == 'filledAdjacentCells') {
        let adjacentCells = this.getAdjacentCells(inputConstraintsTable.row, inputConstraintsTable.column)
        let groupVariables = adjacentCells.map(cell => this.getVariableNameForCell(cell.row, cell.column))

        this.engine.addConstraint(
          new SymbolsCountConstraint(
            groupVariables,
            inputConstraintsTable.symbols,
            inputConstraintsTable.filledCells
          )
        )
      } else if(inputConstraintsTable.type == 'symbolCount') {
        let groupVariables = inputConstraintsTable.cels.map(cell => this.getVariableNameForCell(cell.row, cell.column))

        this.engine.addConstraint(
          new SymbolsCountConstraint(
            groupVariables,
            [inputConstraintsTable.symbol],
            inputConstraintsTable.count
          )
        )
      } else {
        throw new Error('Table constraint type not supported.')
      }
    }
  }

  private getAdjacentCells(row: number, column: number): {row: number, column: number}[] {
    let adjacentCells: {row: number, column: number}[] = []

    for(let rowAjacent=row-1; rowAjacent<=row + 1; rowAjacent++) {
      for(let columnAdjacent=column-1; columnAdjacent<=column+1; columnAdjacent++) {      
        if(this.cellIsOutsideTable(rowAjacent, columnAdjacent)) continue
        if(rowAjacent == row && columnAdjacent == column) continue
        
        adjacentCells.push({
          row: rowAjacent, 
          column: columnAdjacent
        })
      }
    }

    return adjacentCells
  }

  private cellIsOutsideTable(row: number, column: number): boolean {    
    return (
      row < 0 ||
      row > this.rows - 1 ||
      column < 0 ||
      column > this.columns - 1
    )
  }

  printTable(): void {
    const solution = this.getSolution()
    console.table(solution)
  }

  getSolution(): any[][] {
    let solution = []

    for(let r=0; r<this.rows; r++) {
      let row = []
      for(let c=0; c<this.columns; c++) {
        const variableName = this.getVariableNameForCell(r, c)
        const domain = this.engine.getDomain(variableName)
        row.push(domain.length > 1 ? domain.join() : domain[0])
      }
      solution.push(row)
    }

    return solution
  }

}

class SingleClosedLoopConstraint extends AbstractConstraint {
  
  rows: number
  columns: number
  getVariableNameForCell: Function
  
  constructor(rows: number, columns: number, getVariableNameForCell: Function) {
    super()

    this.rows = rows
    this.columns = columns
    this.getVariableNameForCell = getVariableNameForCell
  }

  applyForVariable(variableName: string, list: Variable[]): ApplyForVariableResponse {

    const variable = this.getVariableFromList(variableName, list)
    if(variable.domain.length > 1) return { status: 'NO_CHANGES' }
    
    const tracks = Tracks
      .filter(track => track.north || track.east || track.south || track.west)
      .map(track => track.symbol)

    if(!tracks.includes(variable.domain[0])) return { status: 'NO_CHANGES' }
    
    let variablesToProcess = [variableName]
    let variablesInLoop = [variableName]
    let loopFound = false

    do {
      let variableToProcess = variablesToProcess.shift() as string
      let variable = this.getVariableFromList(variableToProcess, list)
      console.log(variable)
      
    } while( variablesToProcess.length > 0)

    if(loopFound) {    
      const numberOfTracksInTable = list.reduce((acc, curr) => curr.domain.length == 1 && tracks.includes(curr.domain[0]) ? acc + 1 : acc, 0)
      return { status: numberOfTracksInTable == variablesInLoop.length ? 'NO_CHANGES' : 'CONTRADICTION'}
    }

    return { status: 'NO_CHANGES' }  
  }
}