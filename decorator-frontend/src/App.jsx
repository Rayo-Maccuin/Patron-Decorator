import { useState } from 'react'
import CafeConfigurador from './components/CafeConfigurador'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>☕ Patrón Decorator - Configurador de Café</h1>
        <p>Crea tu bebida agregando complementos</p>
      </header>
      <main className="main">
        <CafeConfigurador />
      </main>
    </div>
  )
}

export default App
