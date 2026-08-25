import {useState} from 'react'

const Contador = () => {

    // HOOK - useSate - MManipula o estado da variável
    // Declaração de variável
    // Variável para pascalCase
    //      váriavel e função
    const [contador,setContador]=useState(0);

  return (
    <>
      <h1>
        Contagem Inicial: {contador}
      </h1>
      {/* uma função que chama outra função é Callback */}
      <button onClick={()=>setContador(contador +1)}>Aumentar</button>
    </>
  )
}

export default Contador

