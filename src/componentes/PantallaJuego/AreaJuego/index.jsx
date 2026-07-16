import './AreaJuego.css';
import { Globo } from '../Globo';

const AreaJuego = () => {

    const cuadrosMapeados = Array(16).fill(null)
/*
    const globosData = [
        { color: 'rojo', valor: 1, tipo: 'positivo' },
        { color: 'verde', valor: 2, tipo: 'positivo' },
        { color: 'azul', valor: 5, tipo: 'positivo' },
        { color: 'negro', valor: -3, tipo: 'negativo' }
    ];

*/

    return (
        <section className="area-juego-lienzo">

            {cuadrosMapeados.map((idCuadro) => {
                return (
                    <div key={idCuadro} className="celda-juego">

                    </div>
                );
            })}

        </section>
    );
}
export { AreaJuego };
