import { useState } from 'react'
import './App.css'
// import Portfolio from './components/Portfolio'
import Portfolio from './components/PortfolioTwo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Portfolio />
    </>
  )
}

export default App
