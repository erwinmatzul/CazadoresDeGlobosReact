import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {JuegoProvider} from './Context/JuegoContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <JuegoProvider>
    <App />
    </JuegoProvider>
  </StrictMode>,
)
