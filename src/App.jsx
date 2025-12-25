import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import { examples } from './examples/exampleList'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {examples.map((example) => (
        <Route key={example.path} path={example.path} element={<example.component />} />
      ))}
    </Routes>
  )
}

export default App
