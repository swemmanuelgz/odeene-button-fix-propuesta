import Header from './components/Header'
import Hero from './components/Hero'
import './App.css'

/**
 * Componente principal de la aplicación
 * Renderiza la landing page de Odeene con header y sección hero
 */
function App() {
  return (
    <div className="app">
      {/* Header con navegación */}
      <Header />
      
      {/* Sección principal con imagen de fondo y contenido */}
      <Hero />
    </div>
  )
}

export default App
