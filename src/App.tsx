import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"

import { NavBar } from "./components/navbar/navbar"
import { Home } from "./pages/home/home"

function App() {

  return (
    <div>
      <BrowserRouter>
        <NavBar />
        <div>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  )
}

export default App
