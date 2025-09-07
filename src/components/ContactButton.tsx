import './ContactButton.css'

/**
 * Componente ContactButton
 * Botón principal de llamada a la acción para iniciar contacto
 * Este es el componente enfocado de la propuesta de landing
 */
const ContactButton = () => {
  /**
   * Maneja el click del botón de contacto
   * Aquí se implementará la funcionalidad principal del botón
   */
  const handleContactClick = () => {
    // TODO: Implementar funcionalidad específica del botón
    // Por ahora mostramos un mensaje temporal
    alert("¡Funcionalidad del botón de contacto lista para implementar!");
  }

  return (
    <div className="contact-button-container">
      <button 
        className="contact-button"
        onClick={handleContactClick}
        aria-label="Iniciar contacto"
      >
        {/* Texto del botón */}
        <span className="contact-text">
          inicio.contacte
        </span>
        
        {/* Icono de email */}
        <img 
          src="/images/icono_mail.png" 
          alt="Email icon" 
          className="contact-icon"
        />
      </button>
      
      {/* Texto descriptivo debajo del botón */}
      <p className="contact-description">
        Conecta con nuestro equipo de expertos
      </p>
    </div>
  )
}

export default ContactButton
