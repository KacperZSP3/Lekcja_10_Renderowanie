import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '.\/index.css'
import AktywnaLekcja from './Jak_dziala_renderowanie_w_Reakcie.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AktywnaLekcja />
  </StrictMode>,
)
