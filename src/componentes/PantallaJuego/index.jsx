import '../PantallaJuego/PantallaJuego.css'
import { AreaJuego } from './AreaJuego'
import { EncabezadoJuego } from './EncabezadoJuego';

function PantallaJuego() {
    return (
        <main className="pantalla-juego-container">

            <div className="sol-animado"></div>

            <div className="nube-vectorial posicion-1"></div>
            <div className="nube-vectorial posicion-2"></div>
            <div className="nube-vectorial posicion-3"></div>
            <div className="nube-vectorial posicion-4"></div>

            <div className="interfaz-juego">
                <EncabezadoJuego />
                <AreaJuego />
            </div>
        </main>
    );
}
export { PantallaJuego };
