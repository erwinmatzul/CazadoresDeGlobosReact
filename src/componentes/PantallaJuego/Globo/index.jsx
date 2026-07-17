import { useContext } from 'react';
import '../Globo/Globo.css';
import { JuegoContext } from '../../../Context/JuegoContext';

const Globo = ({ color, index, generarNuevoGlobo }) => {

    const { setPuntaje,
        setContadorPositivo,
        setContadorNegro,
        setContadorTotal,
        cuadroGrid,
        setCuadroGrid,

    } = useContext(JuegoContext)

    const sumarValores = (color, index, generarNuevoGlobo) => {

        if (color == "rojo") {
            setPuntaje(prev => prev + 1)
            setContadorPositivo(prev => prev + 1)

        } else if (color == "verde") {
            setPuntaje(prev => prev + 2)
            setContadorPositivo(prev => prev + 1)

        } else if (color == "azul") {
            setPuntaje(prev => prev + 5)
            setContadorPositivo(prev => prev + 1)

        } else if (color == "negro") {
            setPuntaje(prev => prev - 3)
            setContadorNegro(prev => prev + 1)
        }
        setContadorTotal(prev => prev + 1)
       

        let copiaGrid = [...cuadroGrid]
        copiaGrid[index] = null 
        setCuadroGrid(copiaGrid)
         generarNuevoGlobo()
        
    }

    return (
        <div onClick={() => sumarValores(color,index, generarNuevoGlobo)}
            className={`target-globo ${color}`}>

            <div className="pop-brillo"></div>
            <div className="pop-nudo"></div>
            <div className="pop-hilo"></div>
        </div>
    );
};

export { Globo };
