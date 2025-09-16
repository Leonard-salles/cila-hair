import { BrowserRouter, Routes, Route } from "react-router-dom"

import { NavBar } from "./components/navbar/navbar"
import { Home } from "./pages/home/home"
import { Footer } from "./components/footer/footer"
// import { Agendamento } from "./pages/agendamento/agendamento"

function App() {

  return (
    <div className="flex flex-col min-h-screen">
      <BrowserRouter>
        <NavBar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* <Route path="/scheduling/:service?" element={<Agendamento />} /> */}
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </div>
  )
}

export default App
