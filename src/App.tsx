import { Box, Stack, Group, Text } from '@mantine/core'

import  ExampleCard from './Showcases/ShowcaseCard'

import examples from './Showcases/config'

export default function App() {

  return (
    <>
      <div className="container">
        <div className="header">
          <div className='center'>
            <Box className="header" c="white">
              <Stack
                h={44}
                align="stretch"
                justify="center"
                gap="md"
              >
                <Group gap={8}>
                  <Text size="xl" fw={400}>
                    Logiks
                  </Text>
                  <Text size="xl" fw={300}>
                    examples
                  </Text>
                </Group>
              </Stack>
            </Box>
          </div>
        </div>
        <div className="content">
          {examples.map((example, index) => (
            <div key={index} style={{backgroundColor: index % 2 == 1 ? '#eeeeee' : '#dddddd', paddingTop: 10, paddingBottom: 5}}>
              <ExampleCard
                key={example.title}
                example={example}
              />
            </div>
          ))}
        </div>
      </div>  
    </>
  )  
}