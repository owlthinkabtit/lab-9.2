import './App.css'
import { useState } from 'react'
import { TextInput } from './components/TextInput/TextInput'
import StatsDisplay from './components/StatsDisplay/StatsDisplay'




function App() {
  const [text, setText] = useState("")
  return (
    <div style={{ padding: '20px' }}>
      <TextInput onTextChange={(val) => setText(val)} />
      <hr />
      <StatsDisplay text={text} />
    </div>
  )
}

export default App
