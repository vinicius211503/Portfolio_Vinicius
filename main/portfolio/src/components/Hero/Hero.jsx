import Icone from '../Icone/Icone.jsx'
 
function Hero({ nome, cargo, resumo }) {
  return (
    <section className="hero" id="topo">
      <div className="container hero__linha">
        <div className="hero__texto">
          <p className="hero__status">em busca do primeiro estágio</p>
          <h1>
            {nome}
            <span>.</span>
          </h1>
          <p className="hero__cargo">{cargo}</p>
          <p className="hero__resumo">{resumo}</p>
          <div className="hero__acoes">
            <a className="botao botao--primario" href="#projetos">
              ver projetos <Icone nome="seta" tamanho={18} />
            </a>
            <a className="botao botao--contorno" href="#contato">
              falar comigo
            </a>
          </div>
        </div>
 
        <figure className="hero__foto">
          <img
            src="/foto-vinicius.webp"
            alt={`Retrato de ${nome}`}
          />
        </figure>
      </div>
    </section>
  )
}
 
export default Hero