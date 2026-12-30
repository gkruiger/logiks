export type PuzzleHandle = {
  solve: () => void
  reset: () => void
}

export type PuzzleProps = {
  onSolvedChange: (isSolved: boolean) => void
}

export type Example = {
  title: string
  description: string
  rules: string[]
  component: React.ForwardRefExoticComponent<
    PuzzleProps & React.RefAttributes<PuzzleHandle>
  >
}