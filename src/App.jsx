import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import NotFound from './pages/NotFound'
import { Navbar } from './components/Navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <Router>
   <Navbar />
   <div className="container mx-auto p-4">
    <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
    </Routes>
   </div>

   </Router>
    </>
  )
}

export default App
