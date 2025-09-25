import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import Empleados from './pages/Empleados'
import Navbar from './components/Navbar'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/empleados" element={<Empleados />} />
        </Routes>
      </main>

      <footer className="footer">
        Yael Lopez Mariano ... 
        <div className="links">
          <NavLink to="/">Inicio</NavLink>
          <NavLink to="/empleados">Empleados</NavLink>
        </div>
      </footer>
    </>
  )
}
