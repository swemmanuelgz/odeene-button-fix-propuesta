import ContactButton from './ContactButton'
import './Hero.css'

/**
 * Componente Hero
 * Sección principal de la landing page con imagen de fondo y contenido
 */
const Hero = () => {
  return (
    <section className="hero">
      {/* Imagen de fondo */}
      <div className="hero-background">
        <img 
          src="/images/Odeene-letras-oficina-original-IFMNCA7G.jpg" 
          alt="Oficina Odeene" 
          className="hero-bg-image"
        />
      </div>

      {/* Overlay para mejorar legibilidad del texto */}
      <div className="hero-overlay"></div>

      {/* Contenido principal */}
      <div className="hero-content">
        <div className="hero-container">
          {/* Texto superior pequeño */}
          <p className="hero-subtitle">
            📢 HAGA CRECER SU NEGOCIO CON NOSOTROS
          </p>

          {/* Título principal */}
          <h1 className="hero-title">
            Talento para la<br />
            transformación<br />
            digital
          </h1>

          {/* Botón de contacto - Componente principal enfocado */}
          <ContactButton />
        </div>
      </div>
    </section>
  )
}

export default Hero
