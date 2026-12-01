import { useState } from 'react'
import './card.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div class="card">
      <img class="foto" src="https://i.pinimg.com/736x/54/c2/be/54c2bebc4e63f94cfefbb3777f2e0cc8.jpg"/>
      <div class="nome">
        <h1>Nome: Peter silva resing</h1>
        <h2>Não sei oque escrever aqui professor, só saiba que eu estive aqui fazendo tudo do 0 ta legal, ja deu cara</h2>
      </div>
      <div class="botlike">
        <h2>❤️</h2>
      </div>
    </div>
    </>
  )
}

export default App
