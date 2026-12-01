import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function NovoAviso({ adicionarAviso }) {
  const navigate = useNavigate()

  const [titulo, setTitulo] = useState('')
  const [categoria, setCategoria] = useState('Geral')
  const [urgencia, setUrgencia] = useState('normal')
  const [autor, setAutor] = useState('Secretaria Escolar')
  const [mensagem, setMensagem] = useState('')

  function publicarAviso(event) {
    event.preventDefault()

    if (!titulo.trim() || !mensagem.trim()) {
      alert('Preencha o título e a mensagem do aviso.')
      return
    }

    const dataAtual = new Date().toLocaleDateString('pt-BR')

    const novoAviso = {
      id: Date.now(),
      titulo: titulo.trim(),
      mensagem: mensagem.trim(),
      categoria: categoria,
      urgencia: urgencia,
      autor: autor.trim() || 'Secretaria Escolar',
      dataPublicacao: dataAtual
    }

    adicionarAviso(novoAviso)

    alert('Aviso publicado com sucesso!')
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
            <label htmlFor="titulo">Título do Aviso</label>
            <input
              id="titulo"
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ex: Reunião de Pais"
            />
          </div>

          <div className="form-group">
            <label htmlFor="categoria">Categoria</label>
            <select
              id="categoria"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
            >
              <option value="Reunião">Reunião</option>
              <option value="Atividades">Atividades</option>
              <option value="Prazos">Prazos</option>
              <option value="Eventos">Eventos</option>
              <option value="Geral">Geral</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="urgencia">Nível de Urgência</label>
            <select
              id="urgencia"
              value={urgencia}
              onChange={(e) => setUrgencia(e.target.value)}
            >
              <option value="urgente">🔴 Urgente</option>
              <option value="normal">🟡 Normal</option>
              <option value="informativo">🔵 Informativo</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="autor">Responsável / Setor</label>
            <input
              id="autor"
              type="text"
              value={autor}
              onChange={(e) => setAutor(e.target.value)}
              placeholder="Ex: Secretaria Escolar, Direção"
            />
          </div>

          <div className="form-group">
            <label htmlFor="mensagem">Mensagem</label>
            <textarea
              id="mensagem"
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