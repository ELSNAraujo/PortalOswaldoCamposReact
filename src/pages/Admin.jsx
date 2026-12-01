import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'

function Admin({ avisos, estaLogado, editarAviso, excluirAviso, fazerLogout }) {
  const [editandoId, setEditandoId] = useState(null)
  const [titulo, setTitulo] = useState('')
  const [categoria, setCategoria] = useState('Geral')
  const [urgencia, setUrgencia] = useState('normal')
  const [mensagem, setMensagem] = useState('')

  if (!estaLogado) {
    return <Navigate to="/login" />
  }

  function iniciarEdicao(aviso) {
    setEditandoId(aviso.id)
    setTitulo(aviso.titulo)
    setCategoria(aviso.categoria || 'Geral')
    setUrgencia(aviso.urgencia || 'normal')
    setMensagem(aviso.mensagem)
  }

  function salvarEdicao(event) {
    event.preventDefault()

    editarAviso(editandoId, {
      titulo: titulo.trim(),
      categoria,
      urgencia,
      mensagem: mensagem.trim()
    })

    setEditandoId(null)
    alert('Aviso atualizado com sucesso!')
  }

  function confirmarExclusao(id) {
    const confirmou = window.confirm('Tem certeza que deseja excluir este aviso?')
    if (confirmou) {
      excluirAviso(id)
    }
  }

  return (
    <main className="container main-content">
      <section className="avisos-card">
        <div className="section-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <h1>⚙️ Painel Administrativo</h1>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Link to="/novo-aviso" className="btn-publicar" style={{ textDecoration: 'none' }}>
              + Novo Aviso
            </Link>
            <button onClick={fazerLogout} className="btn-sair">
              Sair
            </button>
          </div>
        </div>

        {editandoId && (
          <form onSubmit={salvarEdicao} className="form-edicao">
            <h3>Editando Aviso</h3>

            <div className="form-group">
              <label>Título</label>
              <input
                type="text"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Categoria</label>
              <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
                <option value="Reunião">Reunião</option>
                <option value="Atividades">Atividades</option>
                <option value="Prazos">Prazos</option>
                <option value="Eventos">Eventos</option>
                <option value="Geral">Geral</option>
              </select>
            </div>

            <div className="form-group">
              <label>Urgência</label>
              <select value={urgencia} onChange={(e) => setUrgencia(e.target.value)}>
                <option value="urgente">🔴 Urgente</option>
                <option value="normal">🟡 Normal</option>
                <option value="informativo">🔵 Informativo</option>
              </select>
            </div>

            <div className="form-group">
              <label>Mensagem</label>
              <textarea
                rows="4"
                value={mensagem}
                onChange={(e) => setMensagem(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn-publicar">Salvar Alterações</button>
              <button type="button" onClick={() => setEditandoId(null)} className="btn-cancelar">
                Cancelar
              </button>
            </div>
          </form>
        )}

        <div className="lista-admin">
          {avisos.map((aviso) => (
            <div key={aviso.id} className="item-admin">
              <div>
                <strong>{aviso.titulo}</strong>
                <p style={{ margin: '4px 0', fontSize: '0.9rem', color: '#475569' }}>
                  {aviso.categoria || 'Geral'} • {aviso.urgencia} • {aviso.dataPublicacao || 'Sem data'}
                </p>
              </div>
              <div className="acoes-admin">
                <button onClick={() => iniciarEdicao(aviso)} className="btn-editar">
                  Editar
                </button>
                <button onClick={() => confirmarExclusao(aviso.id)} className="btn-excluir">
                  Excluir
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Admin