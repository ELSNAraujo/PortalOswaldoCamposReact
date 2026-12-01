import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import NovoAviso from './pages/NovoAviso'
import Login from './pages/Login'
import Admin from './pages/Admin'

function App() {
  const [estaLogado, setEstaLogado] = useState(() => {
    return localStorage.getItem('mural_logado') === 'true'
  })

  const [avisos, setAvisos] = useState(() => {
    const avisosSalvos = localStorage.getItem('mural_avisos_v2')

    if (avisosSalvos) {
      return JSON.parse(avisosSalvos)
    }

    return [
      {
        id: 1,
        titulo: 'Encerramento do Ano Letivo, Avaliações e Recuperação',
        mensagem:
          'Atenção pais e alunos: as avaliações do 2º ao 9º ano ocorrem de 30/11 a 04/12/2026, e a Recuperação Final de 10 a 14/12/2026. O encerramento do ano letivo (2º ao 9º ano) e a liberação do 1º ano por progressão direta acontecem no dia 15/12/2026.',
        categoria: 'Atividades',
        urgencia: 'urgente',
        autor: 'Gestão Escolar / SEMED',
        dataPublicacao: '01/12/2026'
      },
      {
        id: 2,
        titulo: 'Período de Rematrícula e Matrícula',
        mensagem:
          'Atenção responsáveis: o período de Rematrícula será de 16 a 18/12/2026, e as Matrículas novas acontecerão de 21 a 24/12/2026 na secretaria da escola.',
        categoria: 'Prazos',
        urgencia: 'urgente',
        autor: 'Secretaria Escolar',
        dataPublicacao: '01/12/2026'
      },
      {
        id: 3,
        titulo: '[Professores] Entrega de Relatórios e Quadro Situacional',
        mensagem:
          'Atenção docentes: o prazo final para entrega dos Relatórios e do Quadro Situacional da Aprendizagem na escola é até o dia 14/12/2026.',
        categoria: 'Prazos',
        urgencia: 'urgente',
        autor: 'Gestão Escolar',
        dataPublicacao: '01/12/2026'
      },
      {
        id: 4,
        titulo: '[Professores] Conselho de Professores e Recesso',
        mensagem:
          'O Conselho de Professores será realizado no dia 15/12/2026. O recesso docente ocorrerá de 04 a 18/01/2027, com retorno previsto para as escolas em 19/01/2027.',
        categoria: 'Reunião',
        urgencia: 'normal',
        autor: 'Coordenação / SEMED',
        dataPublicacao: '01/12/2026'
      },
      {
        id: 5,
        titulo: '[Gestão/Secretaria] Entregas de Documentação na SEMED',
        mensagem:
          'Cronograma administrativo junto à SEMED Icatu-MA: entrega das atas de 21 a 30/12/2026 e entrega das matrículas de 04 a 11/01/2027.',
        categoria: 'Prazos',
        urgencia: 'informativo',
        autor: 'SEMED Icatu-MA',
        dataPublicacao: '01/12/2026'
      }
    ]
  })

  useEffect(() => {
    localStorage.setItem('mural_avisos_v2', JSON.stringify(avisos))
  }, [avisos])

  function fazerLogin() {
    setEstaLogado(true)
    localStorage.setItem('mural_logado', 'true')
  }

  function fazerLogout() {
    setEstaLogado(false)
    localStorage.removeItem('mural_logado')
  }

  function adicionarAviso(novoAviso) {
    setAvisos((avisosAtuais) => [novoAviso, ...avisosAtuais])
  }

  function editarAviso(id, dadosAtualizados) {
    setAvisos((avisosAtuais) =>
      avisosAtuais.map((aviso) =>
        aviso.id === id ? { ...aviso, ...dadosAtualizados } : aviso
      )
    )
  }

  function excluirAviso(id) {
    setAvisos((avisosAtuais) => avisosAtuais.filter((aviso) => aviso.id !== id))
  }

  return (
    <BrowserRouter>
      <div className="app">
        <Navbar estaLogado={estaLogado} />

        <Routes>
          <Route path="/" element={<Home avisos={avisos} />} />
          <Route path="/login" element={<Login fazerLogin={fazerLogin} />} />
          <Route
            path="/admin"
            element={
              <Admin
                avisos={avisos}
                estaLogado={estaLogado}
                editarAviso={editarAviso}
                excluirAviso={excluirAviso}
                fazerLogout={fazerLogout}
              />
            }
          />
          <Route
            path="/novo-aviso"
            element={
              estaLogado ? (
                <NovoAviso adicionarAviso={adicionarAviso} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
        </Routes>

        <footer>
          <p>© 2026 Escola Municipal Oswaldo Campos - Mural Informativo</p>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App