import Aviso from '../components/Aviso'
import Feriado from '../components/Feriado'

function Home({ avisos }) {

  return (

    <main className="container main-content">

      <section id="inicio" className="welcome">

        <h1>
          Bem-vindo(a) ao Mural da Escola Oswaldo Campos
        </h1>

        <p>
          Acompanhe os avisos da gestão, atividades das turmas
          e comunicados importantes.
        </p>

      </section>

      <div className="content-grid">

        <section className="avisos-card">

          <div className="section-title">
            <h2>📢 Últimos Avisos</h2>
          </div>

          <div className="avisos">

            {avisos.map((aviso) => (

              <Aviso
                key={aviso.id}
                titulo={aviso.titulo}
                mensagem={aviso.mensagem}
                autor={aviso.autor}
                urgencia={aviso.urgencia}
              />

            ))}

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

      {/* Dados obtidos através da API */}
      <Feriado />

    </main>
  )
}

export default Home