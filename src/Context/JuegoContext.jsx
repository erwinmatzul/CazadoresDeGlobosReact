import { createContext, useEffect, useState } from "react";
const JuegoContext = createContext()

const JuegoProvider = ({ children }) => {

    const [estadoPantalla, setEstadoPantalla] = useState("Inicio")
    const [inputValue, setInputValue] = useState('')
    const [estadoTiempo, setEstadoTiempo] = useState(5);
    const [juegoIniciado, setJuegoIniciado] = useState(false);

    const handleInput = (valor) => {
        setInputValue(valor)
    }

    const reiniciarJuego = () => {
        setEstadoTiempo(5);
        setJuegoIniciado(true);
        setEstadoPantalla("Juego")
    }

    useEffect(() => {
        if (juegoIniciado == false) {
            return
        }

        const contadorID = setInterval(() => {

            setEstadoTiempo((prevTiempo) => {

                if (prevTiempo > 0) {
                    return prevTiempo - 1;
                } else {
                    clearInterval(contadorID);
                    setJuegoIniciado(false)
                    setEstadoPantalla("Final")
                    return prevTiempo;
                }
            });

        }, 1000);

        return () => clearInterval(contadorID);
    }, [juegoIniciado]);

    return (
        <JuegoContext.Provider value={{
            estadoPantalla,
            setEstadoPantalla,
            handleInput,
            setInputValue,
            inputValue,
            estadoTiempo,
            setEstadoTiempo,
            juegoIniciado,
            setJuegoIniciado,
            reiniciarJuego,
        }}>
            {children}
        </JuegoContext.Provider>
    )
}

export { JuegoContext, JuegoProvider }