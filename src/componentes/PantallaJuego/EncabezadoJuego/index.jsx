import { TarjetaInformacion } from '../TarjetaInformacion';
import '../EncabezadoJuego/EncabezadoJuego.css';
import { useContext } from 'react';
import { JuegoContext } from '../../../Context/JuegoContext';


const EncabezadoJuego = () => {
    const { inputValue, estadoTiempo } = useContext(JuegoContext)
    
    return (
        <header className="encabezado-juego">
            <TarjetaInformacion titulo="👤 Jugador" valor={inputValue} />
            <TarjetaInformacion titulo="⏱️ Tiempo" valor={estadoTiempo} />
            <TarjetaInformacion titulo="🎈 Puntaje" valor="0" />
        </header>
    );
};

export { EncabezadoJuego };
