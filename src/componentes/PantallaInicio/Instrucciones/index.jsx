import "../Instrucciones/Intrucciones.css"

const Instrucciones = () => {
    return (
        <section className="instrucciones">

            <h2 className="titulo-instrucciones">
                📜 Instrucciones
            </h2>

            <ul className="lista-instrucciones">
                <li>Escribe tu nombre para comenzar.</li>
                <li>Haz clic sobre los globos antes de que desaparezcan.</li>
                <li>Cada color tiene un puntaje diferente.</li>
                <li>Evita los globos negros, restan puntos.</li>
                <li>Tienes 30 segundos para obtener el mayor puntaje.</li>
            </ul>

        </section>
    );
};

export { Instrucciones };