import './AreaJuego.css';
import { Globo } from '../Globo';

const AreaJuego = () => {
 
    const cuadrosMapeados = Array.from({ length: 9 }, (_, index) => index);

    return (
        <section className="area-juego-lienzo">

            {cuadrosMapeados.map((idCuadro) => {
                return (
                    <div key={idCuadro} className="celda-juego">
                       
                        {idCuadro === 1 && <Globo color="rojo" />}
                        {idCuadro === 3 && <Globo color="verde" />}
                        {idCuadro === 4 && <Globo color="azul" />}
                        {idCuadro === 7 && <Globo color="negro" />}
                    </div>
                );
            })}

        </section>
    );
}
    export { AreaJuego };
