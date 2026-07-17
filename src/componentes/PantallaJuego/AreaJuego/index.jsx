import './AreaJuego.css';
import { Globo } from '../Globo';
import { useContext, useEffect } from 'react';
import { JuegoContext } from '../../../Context/JuegoContext';

const AreaJuego = () => {

    const { cuadroGrid} = useContext(JuegoContext)


    return (
        <section className="area-juego-lienzo">

            {cuadroGrid.map((valor, index) => {
                return (
                    <div key={index} className="celda-juego">
                        {
                            valor && <Globo color={valor.color} index={index}/>
                        }
                    </div>
                );
            })}

        </section>
    );
}
export { AreaJuego };
