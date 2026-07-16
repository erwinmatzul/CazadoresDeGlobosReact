import './AreaJuego.css';
import { Globo } from '../Globo';
import { useContext, useEffect } from 'react';
import { JuegoContext } from '../../../Context/JuegoContext';

const AreaJuego = () => {

    const { cuadroGrid, setCuadroGrid, estadoTiempo } = useContext(JuegoContext)

    const globosData = [
        { id: "1", color: 'rojo', valor: 1, tipo: 'positivo' },
        { id: "2", color: 'verde', valor: 2, tipo: 'positivo' },
        { id: "3", color: 'azul', valor: 5, tipo: 'positivo' },
        { id: "4", color: 'negro', valor: -3, tipo: 'negativo' }
    ];

    useEffect(() => {

        let idSet = setInterval(() => {

            setCuadroGrid((prev) => {

            let copiaGrid = [...prev]
            let valor = copiaGrid.every((valor) => valor != null)

            if (valor) {
                return prev
            }

            let globo = globosData[Math.floor(Math.random() * globosData.length)]
            let posicion = Math.floor(Math.random() * copiaGrid.length)
            
            
            while (copiaGrid[posicion] != null) {
                posicion = Math.floor(Math.random() * copiaGrid.length)
            }

            copiaGrid[posicion] = globo
            const posicionDeEsteGlobo = posicion;
            setTimeout(() => {

                setCuadroGrid((prev) => {
                    let nuevoGrid = [...prev];
                    nuevoGrid[posicionDeEsteGlobo] = null;
                    return nuevoGrid;
                })

            }, 3000)

            return copiaGrid
            })

            if (estadoTiempo == 0) {
                clearInterval(idSet)
            }

            console.log("Holaaa")
        }, 1000)
        return () => clearInterval(idSet);
    }, [])


    return (
        <section className="area-juego-lienzo">

            {cuadroGrid.map((valor, index) => {
                return (
                    <div key={index} className="celda-juego">
                        {
                            valor && <Globo color={valor.color} />
                        }
                    </div>
                );
            })}

        </section>
    );
}
export { AreaJuego };
