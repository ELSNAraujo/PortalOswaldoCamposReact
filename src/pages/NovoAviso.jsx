import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function NovoAviso({ adicionarAviso }) {

    const navigate = useNavigate()

  const [titulo, setTitulo] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [urgencia, setUrgencia] = useState('geral')

 function publicarAviso(event) {

  event.preventDefault()

  if (!titulo.trim() || !mensagem.trim()) {
    alert('Preencha o título e a mensagem do aviso.')
    return
  }

  const novoAviso = {
    id: Date.now(),
    titulo: titulo,
    mensagem: mensagem,
    autor: 'Postado por Prof. Elielson agora',
    urgencia: urgencia
  }

  adicionarAviso(novoAviso)

  alert('Aviso publicado com sucesso!')

  setTitulo('')
  setMensagem('')
  setUrgencia('geral')

  navigate('/')
}

  return (
    <main className="container main-content">

      <section className="avisos-card">

        <div className="section-title">
          <h1>📝 Publicar Novo Aviso</h1>
        </div>

        <form onSubmit={publicarAviso}>

          <div className="form-group">
            <label>Título do Aviso</label>

            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ex: Reunião de Pais"
            />
          </div>

          <div className="form-group">
            <label>Urgência</label>

            <select
              value={urgencia}
              onChange={(e) => setUrgencia(e.target.value)}
            >
              <option value="geral">🟢 Geral</option>
              <option value="atencao">🟡 Atenção</option>
              <option value="urgente">🔴 Urgente</option>
            </select>
          </div>

          <div className="form-group">
            <label>Mensagem</label>

            <textarea
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              rows="6"
              placeholder="Digite o conteúdo do comunicado..."
            />
          </div>

          <button type="submit" className="btn-publicar">
            Publicar Aviso
          </button>

        </form>

      </section>

    </main>
  )
}

export default NovoAviso