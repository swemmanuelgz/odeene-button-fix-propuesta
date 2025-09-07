import './Header.css'

/**
 * Componente Header
 * Renderiza la barra de navegación superior con logo y menú
 */
const Header = () => {
  /**
   * Maneja los clicks en los elementos del menú
   * Muestra un alert indicando que es solo un boceto
   */
  const handleMenuClick = () => {
    alert("Esto es solo un boceto de ejemplo :)")
  }

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo de la empresa */}
        <div className="logo">
          <img 
            src="/images/odeene_logo.png" 
            alt="Odeene Logo" 
            className="logo-img"
          />
        </div>

        {/* Navegación principal */}
        <nav className="nav">
          <ul className="nav-list">
            <li>
              <button 
                className="nav-link"
                onClick={() => handleMenuClick()}
              >
                Inicio
              </button>
            </li>
            <li>
              <button 
                className="nav-link"
                onClick={() => handleMenuClick()}
              >
                Sobre nosotros
              </button>
            </li>
            <li>
              <button 
                className="nav-link"
                onClick={() => handleMenuClick()}
              >
                Servicios
              </button>
            </li>
            <li>
              <button 
                className="nav-link"
                onClick={() => handleMenuClick()}
              >
                Contacto
              </button>
            </li>
            <li>
              <button 
                className="nav-link"
                onClick={() => handleMenuClick()}
              >
                Talento
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
