import React, { useContext } from 'react';
import '../PantallaFinal/PantallaFinal.css';
import { JuegoContext } from '../../Context/JuegoContext';

const PantallaFinal = () => {

    const { reiniciarJuego,
            puntaje, 
            contadorPositivo, 
            contadorNegro,
            contadorTotal,
            inputValue
        } = useContext(JuegoContext)

    return (
        <main className="pantalla-final">
            
            <div className="nube-vectorial posicion-1"></div>
            <div className="nube-vectorial posicion-2"></div>
            <div className="nube-vectorial posicion-3"></div>
            <div className="nube-vectorial posicion-4"></div>

            <div className="contenedor-final">
                <header className="final-header">
                    <span className="badge-completado">¡Partida Completada!</span>
                    <h1>Resultados</h1>
                    <p className="sub-usuario">Jugador: <span>{inputValue}</span></p>
                </header>

                <div className="caja-puntaje-final">
                    <span className="label-puntaje">Puntaje Neto</span>
                    <span className="valor-puntaje">{puntaje}</span>
                </div>
               
               {(puntaje < 0) && <p className="mensaje-evaluacion-final">¡Cuidado con los globos negros!</p>}
               {(puntaje >= 0 && puntaje <= 10) && <p className="mensaje-evaluacion-final">¡Buen intento!</p>}
                {(puntaje >= 11 && puntaje <= 25) && <p className="mensaje-evaluacion-final">¡Muy bien!</p>}
                {(puntaje > 25) && <p className="mensaje-evaluacion-final">¡Eres un maestro explotando globos!</p>}
                
                <section className="tabla-metricas">
                    <div className="item-metrica">
                        <span className="nombre-metrica">💥 Total explotados</span>
                        <span className="cuenta-metrica color-neutro">{contadorTotal}</span>
                    </div>
                    <div className="item-metrica">
                        <span className="nombre-metrica">🎈 Globos positivos</span>
                        <span className="cuenta-metrica color-exito">{contadorPositivo}</span>
                    </div>
                    <div className="item-metrica">
                        <span className="nombre-metrica">⚫ Globos negros</span>
                        <span className="cuenta-metrica color-error">{contadorNegro}</span>
                    </div>
                </section>

                <button className="boton-reiniciar-juego" onClick={() => reiniciarJuego()}>
                    Volver a Jugar
                </button>
            </div>
        </main>
    );
};

export { PantallaFinal };
