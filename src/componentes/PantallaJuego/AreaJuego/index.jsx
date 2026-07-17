import './AreaJuego.css';
import { Globo } from '../Globo';
import {useJuegoGlobos} from '../AreaJuego/Hooks/useJuegoGlobos.jsx'

const AreaJuego = () => {

  const {cuadroGrid, generarNuevoGlobo} = useJuegoGlobos()

    return (
        <section className="area-juego-lienzo">

            {cuadroGrid.map((valor, index) => {
                return (
                    <div key={index} className="celda-juego">
                        {
                            valor && <Globo color={valor.color} index={index} generarNuevoGlobo={generarNuevoGlobo} />
                        }
                    </div>
                );
            })}

        </section>
    );
}
export { AreaJuego };
