import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="header">
      <div className="container nav">
        <div className="brand">
          <div className="brand-badge" />
          <span>Aplicación de Empleados</span>
        </div>
        <ul className="nav-list">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/empleados"
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              Empleados
            </NavLink>
          </li>
        </ul>
      </div>
    </header>
  )
}
