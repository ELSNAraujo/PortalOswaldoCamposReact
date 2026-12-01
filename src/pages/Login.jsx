import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login({ fazerLogin }) {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')

  function enviarFormulario(event) {
    event.preventDefault()

    if (email === 'admin@escola.com' && senha === '123456') {
      fazerLogin()
      navigate('/admin')
    } else {
      setErro('E-mail ou senha incorretos. Tente novamente.')
    }
  }

  return (
    <main className="container main-content">
      <section className="avisos-card" style={{ maxWidth: '450px', margin: '0 auto' }}>
        <div className="section-title">
          <h1>🔐 Acesso Administrativo</h1>
        </div>

        <form onSubmit={enviarFormulario}>
          <div className="form-group">
            <label htmlFor="email">E-mail Institucional</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@escola.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="senha">Senha</label>
            <input
              id="senha"
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Digite sua senha"
              required
            />
          </div>

          {erro && <p style={{ color: '#dc2626', marginBottom: '12px' }}>{erro}</p>}

          <button type="submit" className="btn-publicar">
            Entrar no Painel
          </button>
        </form>
      </section>
    </main>
  )
}

export default Login