import { useState } from 'react'
import Aviso from '../components/Aviso'
import Feriado from '../components/Feriado'

function Home({ avisos }) {
  const [filtroUrgencia, setFiltroUrgencia] = useState('todos')
  const [filtroCategoria, setFiltroCategoria] = useState('todas')

  const avisosFiltrados = avisos.filter((aviso) => {
    const bateUrgencia =
      filtroUrgencia === 'todos' || aviso.urgencia === filtroUrgencia
    const bateCategoria =
      filtroCategoria === 'todas' || aviso.categoria === filtroCategoria

    return bateUrgencia && bateCategoria
  })

  return (
    <main className="container main-content">
      <section id="inicio" className="welcome">
        <h1>Bem-vindo(a) ao Mural da Escola Oswaldo Campos</h1>
        <p>
          Acompanhe os avisos da gestão, atividades das turmas e comunicados
          importantes.
        </p>
      </section>

      <div className="content-grid">
        <section className="avisos-card">
          <div className="section-title">
            <h2>📢 Últimos Avisos</h2>
          </div>

          <div className="filtros-mural">
            <select
              value={filtroUrgencia}
              onChange={(e) => setFiltroUrgencia(e.target.value)}
              aria-label="Filtrar por urgência"
            >
              <option value="todos">Todas as urgências</option>
              <option value="urgente">Urgente</option>
              <option value="normal">Normal</option>
              <option value="informativo">Informativo</option>
            </select>

            <select
              value={filtroCategoria}
              onChange={(e) => setFiltroCategoria(e.target.value)}
              aria-label="Filtrar por categoria"
            >
              <option value="todas">Todas as categorias</option>
              <option value="Reunião">Reunião</option>
              <option value="Atividades">Atividades</option>
              <option value="Prazos">Prazos</option>
              <option value="Eventos">Eventos</option>
              <option value="Geral">Geral</option>
            </select>
          </div>

          <div className="avisos">
            {avisosFiltrados.length === 0 ? (
              <p className="sem-avisos">
                Nenhum comunicado encontrado para o filtro selecionado.
              </p>
            ) : (
              avisosFiltrados.map((aviso) => (
                <Aviso
                  key={aviso.id}
                  titulo={aviso.titulo}
                  mensagem={aviso.mensagem}
                  categoria={aviso.categoria}
                  urgencia={aviso.urgencia}
                  autor={aviso.autor}
                  dataPublicacao={aviso.dataPublicacao}
                />
              ))
            )}
          </div>
        </section>

        <section id="turmas" className="turmas-card">
          <div className="section-title">
            <h2>🎓 Turmas</h2>
          </div>

          <div className="turmas">
            <details open>
              <summary>Turno Matutino</summary>
              <ul>
                <li>1º Ano</li>
                <li>2º Ano A e B</li>
                <li>3º Ano A e B</li>
                <li>4º Ano A e B</li>
                <li>5º Ano B</li>
              </ul>
            </details>

            <details>
              <summary>Turno Vespertino</summary>
              <ul>
                <li>5º Ano A</li>
                <li>6º Ano A e B</li>
                <li>7º Ano A e B</li>
                <li>8º Ano A e B</li>
                <li>9º Ano</li>
              </ul>
            </details>
          </div>
        </section>
      </div>

      <Feriado />
    </main>
  )
}

export default Home