import { useState } from 'react'
import './App.css'
// import Portfolio from './components/Portfolio'
import PortfolioTwo from './components/PortfolioTwo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <PortfolioTwo />
    </>
  )
}

export default App
