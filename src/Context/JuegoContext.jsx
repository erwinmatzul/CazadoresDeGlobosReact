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


    const globosData = [
        { id: "1", color: 'rojo', valor: 1, tipo: 'positivo' },
        { id: "2", color: 'verde', valor: 2, tipo: 'positivo' },
        { id: "3", color: 'azul', valor: 5, tipo: 'positivo' },
        { id: "4", color: 'negro', valor: -3, tipo: 'negativo' }
    ];

    const posicionesAleatorios = (copiaGrid) => {
        console.log(copiaGrid)
        let globo = globosData[Math.floor(Math.random() * globosData.length)]
        let posicion = Math.floor(Math.random() * copiaGrid.length)

        while (copiaGrid[posicion] != null) {
            posicion = Math.floor(Math.random() * copiaGrid.length)
        }

        let nuevoGlobo = {
            ...globo,
            id: Math.floor(Math.random() * 100) + Date.now()
        }

        return { nuevoGlobo, posicion }
    }

    const agregaGlobo = () => {

        let copiaGrid = Array(16).fill(null);

        for (let i = 0; i < 5; i++) {
            const { nuevoGlobo, posicion } = posicionesAleatorios(copiaGrid)
            copiaGrid[posicion] = nuevoGlobo
        }

        setCuadroGrid(copiaGrid)
    }

    const generarNuevoGlobo = () => {

        setCuadroGrid((prev) => {
            let copiaGrid = [...prev]

            const { nuevoGlobo, posicion } = posicionesAleatorios(copiaGrid)
            copiaGrid[posicion] = nuevoGlobo

            return copiaGrid
        })
    }

    useEffect(() => {
        agregaGlobo()

        let contadorID = setInterval(() => {
            setCuadroGrid((prev) => {

                let array = Array(16).fill(null);
                let globosActuales = prev.filter(globo => globo != null)

                for (let i = 0; i < globosActuales.length; i++) {
                    let posicion = Math.floor(Math.random() * array.length)

                    while (array[posicion] != null) {
                        posicion = Math.floor(Math.random() * array.length)
                    }

                    array[posicion] = globosActuales[i]
                }
                return array
            })

        }, 6000)
        return () => clearInterval(contadorID);

    }, [])



























    const handleInput = (valor) => {
        setInputValue(valor)
    }

    const reiniciarJuego = () => {
        setEstadoTiempo(30);
        setJuegoIniciado(true);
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
            generarNuevoGlobo
        }}>
            {children}
        </JuegoContext.Provider>
    )
}

export { JuegoContext, JuegoProvider }