import { useContext, useEffect } from "react";
import { JuegoContext } from "../../../../Context/JuegoContext";

const globosData = [
    { id: "1", color: 'rojo', valor: 1, tipo: 'positivo' },
    { id: "2", color: 'verde', valor: 2, tipo: 'positivo' },
    { id: "3", color: 'azul', valor: 5, tipo: 'positivo' },
    { id: "4", color: 'negro', valor: -3, tipo: 'negativo' }
];

const useJuegoGlobos = () => {

    const { cuadroGrid, setCuadroGrid } = useContext(JuegoContext)

    const posicionesAleatorios = (copiaGrid) => {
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

    const agregarGlobos = () => {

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
        agregarGlobos()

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

    return {
        cuadroGrid, generarNuevoGlobo
    }
}


export { useJuegoGlobos }