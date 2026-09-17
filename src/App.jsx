import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import NovoAviso from './pages/NovoAviso'

function App() {

  const [avisos, setAvisos] = useState(() => {

    const avisosSalvos = localStorage.getItem('avisos')

    if (avisosSalvos) {
      return JSON.parse(avisosSalvos)
    }

    return [
      {
        id: 1,
        titulo: 'Reunião de Pais e Mestres',
        mensagem:
          'Atenção responsáveis: nossa reunião bimestral acontecerá nesta sexta-feira, nos horários normais de cada turno.',
        autor: 'Postado pela Gestão há 2 horas',
        urgencia: 'urgente'
      },
      {
        id: 2,
        titulo: 'Feira de Ciências Sustentável',
        mensagem:
          'As inscrições para os projetos do ODS 12 já estão abertas na secretaria. Participe!',
        autor: 'Postado pela Coordenação ontem',
        urgencia: 'geral'
      }
    ]
  })

  // Salva os avisos no navegador sempre que houver alteração
  useEffect(() => {
    localStorage.setItem(
      'avisos',
      JSON.stringify(avisos)
    )
  }, [avisos])

  // Adiciona um novo aviso
  function adicionarAviso(novoAviso) {
    setAvisos((avisosAtuais) => [
      novoAviso,
      ...avisosAtuais
    ])
  }

  return (
    <BrowserRouter>

      <div className="app">

        <Navbar />

        <Routes>

          <Route
            path="/"
            element={
              <Home avisos={avisos} />
            }
          />

          <Route
            path="/novo-aviso"
            element={
              <NovoAviso
                adicionarAviso={adicionarAviso}
              />
            }
          />

        </Routes>

        <footer>
          <p>
            © 2026 Escola Municipal Oswaldo Campos - Mural Informativo
          </p>
        </footer>

      </div>

    </BrowserRouter>
  )
}

export default App