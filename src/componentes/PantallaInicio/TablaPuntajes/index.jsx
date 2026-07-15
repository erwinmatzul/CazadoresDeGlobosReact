import "../TablaPuntajes/TablaPuntajes.css";

const TablaPuntajes = () => {
    return (
        <section className="tabla-puntajes">

            <h2 className="titulo-tabla">
                🎈 Valor de los Globos
            </h2>

            <table>

                <thead>
                    <tr>
                        <th>Color</th>
                        <th>Puntos</th>
                    </tr>
                </thead>

                <tbody>

                    <tr>
                        <td>🔴 Rojo</td>
                        <td>+1</td>
                    </tr>

                    <tr>
                        <td>🟢 Verde</td>
                        <td>+2</td>
                    </tr>

                    <tr>
                        <td>🔵 Azul</td>
                        <td>+5</td>
                    </tr>

                    <tr>
                        <td>⚫ Negro</td>
                        <td>-3</td>
                    </tr>

                </tbody>

            </table>

        </section>
    );
};

export { TablaPuntajes };