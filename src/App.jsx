import { PantallaInicio } from "./componentes/PantallaInicio"

import { PantallaJuego } from "./componentes/PantallaJuego"
import './App.css'
import { JuegoContext } from "./Context/JuegoContext"
import { useContext } from "react"

function App() {

  const { estadoPantalla } = useContext(JuegoContext)

  const PANTALLAS = {
    INICIO: "Inicio",
    JUEGO: "Juego",
    FINAL: "Final",
  };

  return (
    <>
      {(estadoPantalla == PANTALLAS.INICIO) && <PantallaInicio />}
      {(estadoPantalla == PANTALLAS.JUEGO) && <PantallaJuego />}
    </>

  )
}

export default App
