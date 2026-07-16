import { PantallaInicio } from "./componentes/PantallaInicio"

import { PantallaJuego } from "./componentes/PantallaJuego"
import './App.css'
import { JuegoContext } from "./Context/JuegoContext"
import { useContext } from "react"
import { PantallaFinal } from "./componentes/PantallaFinal";

function App() {

  const { estadoPantalla } = useContext(JuegoContext)

  const PANTALLAS = {
    INICIO: "Inicio",
    JUEGO: "Juego",
    FINAL: "Final",
  };

  return (
    <>
      {estadoPantalla == PANTALLAS.INICIO && <PantallaInicio />}
      {estadoPantalla == PANTALLAS.JUEGO && <PantallaJuego />}
      {estadoPantalla == PANTALLAS.FINAL && <PantallaFinal />}
    </>

  )
}

export default App
