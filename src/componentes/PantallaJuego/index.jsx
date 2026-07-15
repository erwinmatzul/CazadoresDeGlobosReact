import '../PantallaJuego/PantallaJuego.css'
import {AreaJuego} from './AreaJuego'
import { EncabezadoJuego } from './EncabezadoJuego';

function PantallaJuego() {
    return (
        <main className="pantalla-juego-container">
            <div className="interfaz-juego">
                <EncabezadoJuego />
                <AreaJuego />
            </div>
        </main>
    );
}

export {PantallaJuego};
