import './App.css'
import { useState } from 'react'
import { TextInput } from './components/TextInput/TextInput'
import StatsDisplay from './components/StatsDisplay/StatsDisplay'




function App() {
  const [text, setText] = useState("initalValue")
  const handleChange = (event: string) => {
    const newText = event;

    setText(newText);
  }
  return (
    <>
      <TextInput onTextChange={handleChange} />
      <StatsDisplay />
    </>
  )
}

export default App
