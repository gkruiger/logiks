import { Engine, type Variable } from './engine.ts'
import { AbstractConstraint, type ApplyForVariableResponse } from './abstractConstraint.ts'

export class ConstraintForTwoVariables extends AbstractConstraint {

  variableA: string
  variableB: string
  compareFunction: (a: any, b: any) => boolean
  solved: boolean

  constructor(variableA: string, variableB: string, compareFunction: (a: any, b: any) => boolean) {
    super()

    this.variableA = variableA
    this.variableB = variableB
    this.compareFunction = compareFunction    

    this.solved = false
  }

  applyForVariable(variableName: string, list: Variable[]): ApplyForVariableResponse {   

    if (variableName !== this.variableA && variableName !== this.variableB) {
      return { status: 'NOT_APPLICABLE' }
    }

    const variableA = this.getVariableFromList(this.variableA, list)
    const variableB = this.getVariableFromList(this.variableB, list)

    let affectedVariables: string[] = []

    // Compare A to B
    for(const valueA of variableA.domain) {
      let atLeastOneMatch = false
      for(const valueB of variableB.domain) {
        if(this.compareFunction(valueA, valueB)) {
          atLeastOneMatch = true
          break
        }
      }

      if(!atLeastOneMatch) {     
        const filteredDomainVariableA = variableA.domain.filter(value => value !== valueA)
        if(filteredDomainVariableA.length == 0) return { status: 'CONTRADICTION' }

        if(filteredDomainVariableA.length !== variableA.domain.length) {
          this.setDomainForVariableInList({name: variableA.name, domain: filteredDomainVariableA}, list)
          affectedVariables.push(variableA.name)
        }
      }
    }

    // Compare B to A
    for(const valueB of variableB.domain) {
      let atLeastOneMatch = false
      for(const valueA of variableA.domain) {
        if(this.compareFunction(valueA, valueB)) {
          atLeastOneMatch = true
          break
        }
      }

      if(!atLeastOneMatch) {     
        const filteredDomainVariableB = variableB.domain.filter(value => value !== valueB)
        if(filteredDomainVariableB.length == 0) return { status: 'CONTRADICTION' }

        if(filteredDomainVariableB.length !== variableB.domain.length) {
          this.setDomainForVariableInList({name: variableB.name, domain: filteredDomainVariableB}, list)
          affectedVariables.push(variableB.name)
        }
      }
    }
    
    if(affectedVariables.length > 0) {
      return  {
        status: 'CHANGES',
        affectedVariables: affectedVariables
      }
    } else {
      return {
        status: 'NO_CHANGES'
      }
    }
  }
}
/*
let engine = new Engine()

const variableNames = ['A', 'B', 'C']
const domain = [1, 2, 5]

for(const variableName of variableNames) {
  engine.addVariable({name: variableName, domain: domain})
}

const notEqual = (a: any, b: any) => a != b

for(let i=0; i<variableNames.length; i++) {
  for(let j=i+1; j<variableNames.length; j++) {
    engine.addConstraint(new ConstraintForTwoVariables(variableNames[i], variableNames[j], notEqual))
  }
}

engine.solve(true)

engine.printVariables()
*/

// A != B
const notEqual = (a: any, b: any) => a != b

// A < B
const lessThan = (a: any, b: any) => a < b

// A > B
const greaterThan = (a: any, b: any) => a > b

// A == B
const equal = (a: any, b: any) => a == b

// SUM A and B == N
const sumOfAandBEquals = (a: any, b: any, total: any) => a + b == total

// SUM A..Z == N
const sumOfAtoZEquals = (args: number[], total: any) => args.reduce((sum, value) => sum + value, 0) === total

const q = (a: number[]) => 