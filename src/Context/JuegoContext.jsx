import { createContext, useEffect, useState } from "react";
const JuegoContext = createContext()

const JuegoProvider = ({ children }) => {

    const [estadoPantalla, setEstadoPantalla] = useState("Inicio")
    const [inputValue, setInputValue] = useState('')
    const [estadoTiempo, setEstadoTiempo] = useState(30);
    const [juegoIniciado, setJuegoIniciado] = useState(false);
    const [cuadroGrid, setCuadroGrid] = useState(Array(16).fill(null))
    const [puntaje, setPuntaje] = useState(0)
    const [contadorPositivo, setContadorPositivo] = useState(0)
    const [contadorNegro, setContadorNegro] = useState(0)
    const [contadorTotal, setContadorTotal] = useState(0)

    const handleInput = (valor) => {
        setInputValue(valor)
    }

    const reiniciarJuego = () => {
        setEstadoTiempo(30);
        setJuegoIniciado(false);
        setEstadoPantalla("Inicio")
        setCuadroGrid(Array(16).fill(null))
        setPuntaje(0)
        setContadorPositivo(0)
        setContadorNegro(0)
        setContadorTotal(0)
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
            cuadroGrid,
            setCuadroGrid,
            puntaje,
            setPuntaje,
            contadorPositivo,
            setContadorPositivo,
            contadorNegro,
            setContadorNegro,
            contadorTotal,
            setContadorTotal,
        }}>
            {children}
        </JuegoContext.Provider>
    )
}

export { JuegoContext, JuegoProvider }