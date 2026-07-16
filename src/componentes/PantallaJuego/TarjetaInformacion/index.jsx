import '../TarjetaInformacion/TarjetaInformacion.css';

const TarjetaInformacion = ({ titulo, valor, destacar }) => {

    return (
        <div className={`tarjeta-info ${destacar ? 'alerta-tiempo' : ''}`}>
            <span className="tarjeta-info-titulo">{titulo}</span>
            <span className="tarjeta-info-valor">{valor}</span>
        </div>
    );
};

export { TarjetaInformacion };
