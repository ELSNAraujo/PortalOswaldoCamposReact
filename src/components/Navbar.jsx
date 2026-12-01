import { Link } from 'react-router-dom'

function Navbar({ estaLogado }) {
  return (
    <header className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="brand">
  <div className="logo-placeholder">
    <img src="/logo-escola.jpg" alt="Logo da Escola Municipal Oswaldo Campos" />
  </div>
  <span>Mural Digital</span>
</Link>

        <nav>
          <Link to="/">Página Inicial</Link>
          <a href="/#turmas">Turmas</a>

          {estaLogado ? (
            <>
              <Link to="/admin">Painel Admin</Link>
              <Link to="/novo-aviso">Novo Aviso</Link>
            </>
          ) : (
            <Link to="/login">Área Administrativa</Link>
          )}
        </nav>

        <div className="user-area">
          <span>{estaLogado ? '👤 Gestão Logada' : '📢 Acesso Público'}</span>
        </div>
      </div>
    </header>
  )
}

export default Navbar