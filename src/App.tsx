import './App.css'

import { BrowserRouter, Navigate, Route, Routes } from 'react-router'

import Topbar from './components/Topbar'
import Sidebar from './components/Sidebar'

import Merger from './views/Merger'
import Converter from './views/Converter'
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
              <Route path="/" element={<Navigate to="/merger" replace />} />
              <Route path="/merger" element={<Merger />} />
              <Route path="/home" element={<Navigate to="/merger" replace />} />
              <Route path="/converter" element={<Converter />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<Navigate to="/merger" replace />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App
