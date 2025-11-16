import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './screens/Home'
import AddTask from './screens/AddTask'
import ShowAllTask from './screens/ShowAllTask'
import UpdateTask from './screens/UpdateTask'
import Footer from './components/Footer'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/AddTask" element={<AddTask/>} />
          <Route path="/ShowAllTask" element={<ShowAllTask/>} />
          <Route path="/UpdateTask" element={<UpdateTask/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
