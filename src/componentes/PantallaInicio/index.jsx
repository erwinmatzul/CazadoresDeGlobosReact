import "../PantallaInicio/PantallaInicio.css";
import { FormularioJugador } from "./FormularioJugador";
import { Instrucciones } from "./Instrucciones";
import { TablaPuntajes } from "./TablaPuntajes";
import { BotonIniciar } from "./BotonIniciar";

function PantallaInicio() {
    return (
        <main className="pantalla-inicio">
            
            <div className="nube-vectorial posicion-1"></div>
            <div className="nube-vectorial posicion-2"></div>
            <div className="nube-vectorial posicion-3"></div>
            <div className="nube-vectorial posicion-4"></div>
            <div className="nube-vectorial posicion-5"></div>
            <div className="nube-vectorial posicion-6"></div>

            <div className="contenedor-inicio">
                <h1>🎈 Explota los Globos</h1>
                <FormularioJugador />
                <Instrucciones />
                <TablaPuntajes />
                <BotonIniciar />
            </div>

        </main>
    );
}

export {PantallaInicio};
