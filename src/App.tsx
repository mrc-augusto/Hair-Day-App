import { Text } from './assets/components/text'

export function App() {
  return (
    <div className="grid gap-5 p-6">
      <div className="flex flex-col gap-2">
        <Text>Texto</Text>
        <Text kind="title" size="lg">
          Texto
        </Text>
      </div>
    </div>
  )
}
