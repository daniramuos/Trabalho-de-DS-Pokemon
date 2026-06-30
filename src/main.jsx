/**
 * PASSO 1 — SETUP (Clean Slate)
 *
 * main.jsx é o ponto de entrada da aplicação React.
 * Sua única responsabilidade é montar o componente raiz <App /> na DOM real
 * dentro do elemento #root definido em index.html.
 *
 * StrictMode é uma ferramenta de desenvolvimento que ativa verificações
 * adicionais e alertas no console, sem impacto em produção.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)