import { useEffect, useState } from 'react'

function Feriado() {

  const [feriado, setFeriado] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)

  useEffect(() => {

    fetch('https://brasilapi.com.br/api/feriados/v1/2026')
      .then((resposta) => resposta.json())
      .then((dados) => {

        const hoje = new Date()

        const proximos = dados
          .filter((item) => new Date(item.date) >= hoje)
          .sort(
            (a, b) =>
              new Date(a.date) - new Date(b.date)
          )

        setFeriado(proximos[0])
        setCarregando(false)

      })
      .catch(() => {
        setErro(true)
        setCarregando(false)
      })

  }, [])

  if (carregando) {
    return (
      <section className="feriado-card">
        <h2>📅 Próximo Feriado</h2>
        <p>Consultando informações...</p>
      </section>
    )
  }

  if (erro) {
    return (
      <section className="feriado-card">
        <h2>📅 Próximo Feriado</h2>
        <p>Não foi possível consultar a API.</p>
      </section>
    )
  }

  return (
    <section className="feriado-card">

      <h2>📅 Próximo Feriado</h2>

      {feriado ? (
        <>
          <h3>{feriado.name}</h3>

          <p>
            Data: {new Date(feriado.date).toLocaleDateString('pt-BR')}
          </p>

          <small>
            Informação obtida por meio de uma API externa.
          </small>
        </>
      ) : (
        <p>Nenhum feriado encontrado.</p>
      )}

    </section>
  )
}

export default Feriado