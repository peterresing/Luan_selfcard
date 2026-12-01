import { useState } from 'react'
import './card.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="card">
        <img className="foto" src="https://i.pinimg.com/736x/54/c2/be/54c2bebc4e63f94cfefbb3777f2e0cc8.jpg"/>
        <div className="nome">
          <h1>Nome: Peter silva resing</h1>
          <h2>Pretensão na área: fazendo senai eu ganho mais money, sou mercenario</h2>
          <h2>Descrição: Não sei oque escrever aqui professor, só saiba que eu estive aqui fazendo tudo do 0 ta legal, ja deu cara</h2>
        </div>

        <div className="area-like">
          <div className="botlike" onClick={() => setCount(count + 1)}>
            <h2>❤️</h2>
          </div>

          {count > 0 && <span className="contador">{count}</span>}
        </div>
      </div>
    </>
  )
}

export default App