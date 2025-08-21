import Header from "./components/Header"

function App() {


  return (
    // fragments
    <div className="container">
        <div className="box">
      <Header/>
      <form>
        <div>
          <lable htmlFor="altura"><span className="span">(exemplo: 1.80)</span></lable>
          <input type="number" id="altura" placeholder="Digite sua Altura"></input>
          onBlur={({target})=>setAltura(parseFloat(target.value))}
        </div>

        <div>
          <lable htmlFor="peso"><span className="span">(exemplo: 80)</span></lable>
          <input type="number" id="peso" placeholder="Digite seu peso"></input>
          onBlur={({target})=>setPeso(parseFloat(target.value))}
        </div>

        <button onClick={calcularImc}>Calcular</button>
      </form>
    </div>
    {/* mostra o resultado ao digitar a altura e peso */}
    {mostrarResultado && (

      <Resultado resultado={resultado}/>
    )}

    </div>
  )
}

export default App
