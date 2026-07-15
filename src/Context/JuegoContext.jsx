import { createContext, useState } from "react";
const JuegoContext = createContext()

const JuegoProvider = ({ children }) => {

    const [estadoPantalla, setEstadoPantalla] = useState("Inicio")
    const [inputValue, setInputValue] = useState('')

    const handleInput = (valor) => {
        setInputValue(valor)
    }
 
    return (
        <JuegoContext.Provider value={{
            estadoPantalla,
            setEstadoPantalla,
            handleInput,
            setInputValue,
            inputValue
        }}>
            {children}
        </JuegoContext.Provider>
    )
}

export { JuegoContext, JuegoProvider }