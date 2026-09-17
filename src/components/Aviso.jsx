function Aviso({ titulo, mensagem, autor, urgencia }) {

  return (
    <article className={`aviso ${urgencia}`}>
      <h3>{titulo}</h3>

      <p>{mensagem}</p>

      <small>{autor}</small>
    </article>
  )
}

export default Aviso