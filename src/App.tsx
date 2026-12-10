import './App.css'

import { BrowserRouter, Route, Routes } from 'react-router'

import Topbar from './components/Topbar'
import Sidebar from './components/Sidebar'

import Home from './views/Home'
import About from './views/About'

function App() {
  return (
    <>
      <BrowserRouter>
        <div className="flex flex-col w-full h-screen overflow-hidden bg-gray-600">
          <Topbar />
          <div className="flex flex-row w-full flex-1 min-h-0 overflow-hidden">
            <Sidebar />

            <Routes>
              <Route path="/home" element={<Home />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App
