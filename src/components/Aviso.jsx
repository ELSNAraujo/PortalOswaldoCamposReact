function Aviso({ titulo, mensagem, categoria, urgencia, autor, dataPublicacao }) {
  const rotulosUrgencia = {
    urgente: '🔴 Urgente',
    normal: '🟡 Normal',
    informativo: '🔵 Informativo'
  }

  const textoUrgencia = rotulosUrgencia[urgencia] || '🔵 Informativo'

  return (
    <article className={`aviso ${urgencia}`}>
      <div className="aviso-topo">
        <span className={`badge-urgencia ${urgencia}`}>
          {textoUrgencia}
        </span>
        {categoria && <span className="badge-categoria">{categoria}</span>}
      </div>

      <h3>{titulo}</h3>
      <p>{mensagem}</p>

      <div className="aviso-rodape">
        <small>Por: {autor}</small>
        {dataPublicacao && <small>Publicado em: {dataPublicacao}</small>}
      </div>
    </article>
  )
}

export default Aviso