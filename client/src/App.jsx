import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import JsonPostForm from './JsonPostForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <JsonPostForm/>
    </>
  )
}

export default App
