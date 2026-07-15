import { useContext } from "react";
import { JuegoContext } from "../../../Context/JuegoContext";
import "../BotonIniciar/BotonIniciar.css";

const BotonIniciar = () => {
    const { setEstadoPantalla, inputValue, setInputValue } = useContext(JuegoContext)

    const validarInput = () => {
    
        if (inputValue.trim() != '') {
            setEstadoPantalla('Juego')
        
        }else{
            alert("Ingrese su nombre")
            setInputValue('')
        }
    }

    return (
        <button className="boton-iniciar" onClick={validarInput}>
            Comenzar Juego
        </button>

    );
};

export { BotonIniciar };