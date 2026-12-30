import { type Example, type PuzzleHandle } from "../Types/types"

import { useRef, useState, type ForwardRefExoticComponent, type PropsWithoutRef, type RefAttributes } from "react"

import { Text, List, Button, Box } from '@mantine/core'
import { RiResetLeftLine } from "react-icons/ri"
import { TbBulb } from "react-icons/tb"

function ExampleCard({ example }: { example: Example }) {
  const puzzleRef = useRef<PuzzleHandle>(null)
  const [isSolved, setIsSolved] = useState(false)

  const Puzzle = example.component as ForwardRefExoticComponent<
    PropsWithoutRef<{ onSolvedChange: (solved: boolean) => void }> & RefAttributes<PuzzleHandle>
  >

  return (
    <div className='center'>
      <Text size="xxl">
        {example.title}
      </Text>
      <Text size="md" pb={16}>
        {example.description}
      </Text>

      <Text fw={450} size="lg">
        Rules
      </Text>

      <List pb={16}>
        {example.rules.map(rule => <List.Item key={rule}>{rule}</List.Item>)}
      </List>

      <Box
        style={{
          paddingBottom: 16, 
          display: 'flex', 
          justifyContent: 'center'
        }}
      >     
        <Puzzle
          ref={puzzleRef}
          onSolvedChange={setIsSolved}
        />
      </Box>

      <Box style={{
        display: "flex",
        justifyContent: 'center',
        paddingBottom: '16px'
      }}>
        <Button
          onClick={() => {
            if(isSolved) {
              puzzleRef.current?.reset()
            } else {
              puzzleRef.current?.solve()
            }
          }}
          variant="contained"
          size="md"
          leftSection={isSolved ? <RiResetLeftLine size={20}/> : <TbBulb size={20}/>}
        >
          {isSolved ? 'Reset' : 'Solve'}
        </Button>
      </Box>
    </div>
  )
}

export default ExampleCard