import {useState, useEffect} from "react"
import Header from "./components/Header"
import "./css/global.css"
import "./css/estilo.css"
import Resultado from "./components/Resultado"

function App() {

  // HOOK-useState- Manipula o estadoda variavel

  const [peso,setPeso]=useState(0);
  const [altura,setAltura]=useState(0);
  const [resultado,setResultado]=useState(0);
  const [mostrarresultado, setMostrarResultado]=useState(false)

  //Função Calcular IMC
const calcularImc=()=>{
  const imc = peso / (altura*altura)
  return setResultado(imc.toFixed(2))
}
useEffect(()=>{
  resultado>0 ? setMostrarResultado(true) : setMostrarResultado(false)
},[resultado])

  return (
    // fragments
    <div className="container">
      <div className="box">
        <Header/>
        <form>
          <div>
            <lable htmlFor="altura"><span className="span">(exemplo: 1.80)</span></lable>
            <input type="number" id="altura" placeholder="Digite sua Altura"
            onBlur={({target})=>setAltura(parseFloat(target.value))}/>
          </div>

          <div>
            <lable htmlFor="peso"><span className="span">(exemplo: 80)</span></lable>
            <input type="number" id="peso" placeholder="Digite seu peso"
             onBlur={({target})=>setPeso(parseFloat(target.value))}/>
          </div>

          <button onClick={calcularImc}>Calcular</button>
        </form>
      </div>
    {/* mostra o resultado ao digitar a altura e peso */}
    {mostrarresultado && (

      <Resultado resultado={resultado}/>
    )}

    </div>
  )
}

export default App
