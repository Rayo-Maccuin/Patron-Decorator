import { useState } from 'react'
import { Coffee, Droplets, Candy, Package, Sparkles, AlertCircle, DollarSign, Zap } from 'lucide-react'
import './CafeConfigurador.css'

const ADDONS = [
  { id: 'leche', nombre: 'Leche', icon: Droplets },
  { id: 'azucar', nombre: 'Azúcar', icon: Candy },
  { id: 'chocolate', nombre: 'Chocolate', icon: Package },
  { id: 'caramelo', nombre: 'Caramelo', icon: Sparkles }
]

export default function CafeConfigurador() {
  const [addonsSeleccionados, setAddonsSeleccionados] = useState([])
  const [resultado, setResultado] = useState(null)
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)

  const toggleAddon = (addon) => {
    setAddonsSeleccionados(prev => {
      if (prev.includes(addon)) {
        return prev.filter(a => a !== addon)
      } else {
        return [...prev, addon]
      }
    })
  }

  const construirBebida = async () => {
    setCargando(true)
    setError(null)
    
    try {
      const response = await fetch('http://localhost:8080/api/bebida', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ addons: addonsSeleccionados })
      })

      if (!response.ok) {
        throw new Error('Error al conectar con el backend')
      }

      const data = await response.json()
      setResultado(data)
    } catch (err) {
      setError(err.message || 'Error al procesar la solicitud')
      console.error(err)
    } finally {
      setCargando(false)
    }
  }

  const limpiar = () => {
    setAddonsSeleccionados([])
    setResultado(null)
    setError(null)
  }

  return (
    <div className="configurador">
      <div className="card">
        <h2>Selecciona tus complementos</h2>
        
        <div className="addons-grid">
          {ADDONS.map(addon => {
            const IconComponent = addon.icon
            return (
              <button
                key={addon.id}
                className={`addon-btn ${addonsSeleccionados.includes(addon.id) ? 'activo' : ''}`}
                onClick={() => toggleAddon(addon.id)}
              >
                <IconComponent className="addon-icon" size={24} />
                <span className="addon-nombre">{addon.nombre}</span>
              </button>
            )
          })}
        </div>

        <div className="acciones">
          <button 
            className="btn-construir" 
            onClick={construirBebida}
            disabled={cargando}
          >
            {cargando ? 'Preparando...' : '☕ Preparar Bebida'}
          </button>
          <button 
            className="btn-limpiar" 
            onClick={limpiar}
          >
            Limpiar
          </button>
        </div>

        {error && (
          <div className="error-message">
            <AlertCircle size={20} className="error-icon" />
            {error}
          </div>
        )}

        {resultado && (
          <div className="resultado">
            <h3>Tu bebida personalizada:</h3>
            <div className="descripcion">
              <p className="bebida-nombre">{resultado.descripcion}</p>
              <p className="bebida-costo">
                Costo: <strong>${resultado.costo.toFixed(2)}</strong>
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="precios">
        <h3><DollarSign size={20} className="inline-icon" /> Lista de Precios</h3>
        
        <div className="precio-item base">
          <div className="precio-left">
            <Coffee size={18} className="precio-icon" />
            <span className="precio-nombre">Café Base</span>
          </div>
          <span className="precio-valor">$50.00</span>
        </div>

        <div className="precio-titulo">Adicionales:</div>
        
        <div className="precio-item">
          <div className="precio-left">
            <Droplets size={18} className="precio-icon" />
            <span className="precio-nombre">Leche</span>
          </div>
          <span className="precio-valor">+$15.00</span>
        </div>
        
        <div className="precio-item">
          <div className="precio-left">
            <Candy size={18} className="precio-icon" />
            <span className="precio-nombre">Azúcar</span>
          </div>
          <span className="precio-valor">+$5.00</span>
        </div>
        
        <div className="precio-item">
          <div className="precio-left">
            <Package size={18} className="precio-icon" />
            <span className="precio-nombre">Chocolate</span>
          </div>
          <span className="precio-valor">+$20.00</span>
        </div>
        
        <div className="precio-item">
          <div className="precio-left">
            <Sparkles size={18} className="precio-icon" />
            <span className="precio-nombre">Caramelo</span>
          </div>
          <span className="precio-valor">+$12.00</span>
        </div>
      </div>
    </div>
  )
}
