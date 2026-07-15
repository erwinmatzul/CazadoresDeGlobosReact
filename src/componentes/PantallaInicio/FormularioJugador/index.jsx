import { useContext } from "react";
import { JuegoContext } from "../../../Context/JuegoContext";
import "./FormularioJugador.css";

const FormularioJugador = () => {
 
    const {handleInput, inputValue} = useContext(JuegoContext)

    return (
        <section className="formulario-jugador">

            <label htmlFor="nombre" className="titulo-input">
                Nombre del jugador
            </label>

            <input
                type="text"
                id="nombre"
                className="input-jugador"
                placeholder="Escribe tu nombre..."
                value={inputValue}
                onChange={(event) => handleInput(event.target.value)}
            />

        </section>
    );
};

export { FormularioJugador };