import React, { useContext } from 'react';
import '../PantallaFinal/PantallaFinal.css';
import { JuegoContext } from '../../Context/JuegoContext';

const PantallaFinal = () => {

    const { reiniciarJuego} = useContext(JuegoContext)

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
                    <p className="sub-usuario">Jugador: <span>NombreJugador</span></p>
                </header>

                <div className="caja-puntaje-final">
                    <span className="label-puntaje">Puntaje Neto</span>
                    <span className="valor-puntaje">25</span>
                </div>

                <p className="mensaje-evaluacion-final">
                    ¡Eres un maestro explotando globos! 👑
                </p>

                <section className="tabla-metricas">
                    <div className="item-metrica">
                        <span className="nombre-metrica">💥 Total explotados</span>
                        <span className="cuenta-metrica color-neutro">18</span>
                    </div>
                    <div className="item-metrica">
                        <span className="nombre-metrica">🎈 Globos positivos</span>
                        <span className="cuenta-metrica color-exito">15</span>
                    </div>
                    <div className="item-metrica">
                        <span className="nombre-metrica">⚫ Globos negros</span>
                        <span className="cuenta-metrica color-error">3</span>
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
