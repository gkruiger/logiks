import { expect, test } from 'vitest'

import { Queens } from './queens'

test('Queens', () => {

  const solutionFound = new Queens(8)

  const solution = [
    [ ' ', ' ', ' ', ' ', ' ', ' ', ' ', 'Q' ],
    [ ' ', ' ', ' ', 'Q', ' ', ' ', ' ', ' ' ],
    [ 'Q', ' ', ' ', ' ', ' ', ' ', ' ', ' ' ],
    [ ' ', ' ', 'Q', ' ', ' ', ' ', ' ', ' ' ],
    [ ' ', ' ', ' ', ' ', ' ', 'Q', ' ', ' ' ],
    [ ' ', 'Q', ' ', ' ', ' ', ' ', ' ', ' ' ],
    [ ' ', ' ', ' ', ' ', ' ', ' ', 'Q', ' ' ],
    [ ' ', ' ', ' ', ' ', 'Q', ' ', ' ', ' ' ],
  ]

  expect(solutionFound).toStrictEqual(solution)
})
