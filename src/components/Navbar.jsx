import { Link } from 'react-router-dom'

function Navbar() {

  return (

    <header className="navbar">

      <div className="container navbar-content">

        <Link to="/" className="brand">

          <div className="logo-placeholder">
            🏫
          </div>

          <span>Mural Digital</span>

        </Link>


        <nav>

          <Link to="/">
            Página Inicial
          </Link>

          <Link to="/novo-aviso">
            Novo Aviso
          </Link>

          <a href="/#turmas">
            Minhas Turmas
          </a>

        </nav>


        <div className="user-area">

          <span>🔔</span>

          <span>
            👤 Prof. Elielson
          </span>

        </div>

      </div>

    </header>

  )
}

export default Navbar