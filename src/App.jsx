import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import "./App.css"
import { Navbar } from "@/components/Navbar"
import { About } from "@/pages/About"
import { Home } from "@/pages/Home"
import { Videos } from "@/pages/Videos"

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
