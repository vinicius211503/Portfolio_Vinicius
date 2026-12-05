import { useEffect, useState } from 'react'
import Card from '../Card/Card.jsx'
import Badge from '../Badge/Badge.jsx'
import Icone from '../Icone/Icone.jsx'
import { coresDasTecnologias } from '../../data/tecnologias.js'

function CardProjeto({ titulo, descricao, tecnologias = [], repositorio }) {
  const chaveCurtida = `curtida-${titulo}`
  const [curtido, setCurtido] = useState(
    () => localStorage.getItem(chaveCurtida) === 'true'
  )

  useEffect(() => {
    localStorage.setItem(chaveCurtida, String(curtido))
  }, [chaveCurtida, curtido])
 
  function curtir() {
    setCurtido((atual) => !atual)
  }
  
  return (
    <Card>
      <h3>{titulo}</h3>
      <p className="cartao__descricao">{descricao}</p>
      <div className="lista-etiquetas">
        {tecnologias.map((tec) => (
          <Badge key={tec} texto={tec} cor={coresDasTecnologias[tec]} />
        ))}
      </div>
      <div className="cartao__rodape">
        <a 
        className='botao botao--primario'
        href={repositorio}
        target='_blank'
        rel='noreferrer'
        aria-label={`Abrir ${titulo} no GitHub em uma nova aba`}
        >
          ver no GitHub <Icone nome="seta" tamanho={18}/>
        </a>
 
         <button
          type="button"
          className={curtido ? 'curtir curtir--ativo' : 'curtir'}
          onClick={curtir}
          aria-label={`${curtido ? 'Remover curtida de' : 'Curtir'} ${titulo}`}
          aria-pressed={curtido}
        >
          <Icone nome="coracao" tamanho={18} />
          {curtido ? 1 : 0}
        </button>
      </div>
    </Card>
  )
}

export default CardProjeto