import { useState, useEffect } from 'react'
import './App.css'
import TiltedCard from './components/TiltedCard'
import EnekoLogo3D from './components/EnekoLogo3D'
import ShinyText from './components/ShinyText'
import MagicBento from './components/MagicBento'
import AnimatedSection from './components/AnimatedSection'
import peluqueriaHero from './assets/enekorg4l.png'
import enekohades from './assets/enekohades.png'
import crismj from './assets/crismj.png'
import noriel from './assets/noriel.png'
import deivpr from './assets/deivpr.png'
import casper from './assets/casper.png'
import polima from './assets/polima.png'
import jquiles from './assets/jquiles.png'
import yanblock from './assets/yanblock.png'
import fernando from './assets/fernando.png'
import sebas from './assets/sebas.png'
import enekoModelNavbarUrl from './assets/Eneko2.glb?url'
import enekoModelSectionUrl from './assets/Eneko3.glb?url'

const galleryItems = Array.from({ length: 8 }, (_, index) => ({
  id: index,
  caption: `Estilo ${index + 1}`
}))

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showGyroModal, setShowGyroModal] = useState(false)
  const [gyroGranted, setGyroGranted] = useState(false)

  const toggleMenu = () => setMenuOpen(!menuOpen)
  const closeMenu = () => setMenuOpen(false)

  // Detectar iOS y mostrar modal de permiso al cargar
  useEffect(() => {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
                  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
    
    const needsPermission = typeof DeviceOrientationEvent !== 'undefined' && 
                           typeof DeviceOrientationEvent.requestPermission === 'function'
    
    if (isIOS && needsPermission && !gyroGranted) {
      // Mostrar modal después de un pequeño delay para que cargue la página
      setTimeout(() => setShowGyroModal(true), 500)
    }
  }, [gyroGranted])

  const handleGyroPermission = async () => {
    try {
      const permission = await DeviceOrientationEvent.requestPermission()
      if (permission === 'granted') {
        setGyroGranted(true)
        window.dispatchEvent(new CustomEvent('gyroPermissionGranted'))
      }
    } catch (error) {
      console.log('Error:', error)
    }
    setShowGyroModal(false)
  }

  const closeGyroModal = () => {
    setShowGyroModal(false)
  }

  return (
    <>
      {/* Modal de permiso para iOS */}
      {showGyroModal && (
        <div className="gyro-modal-overlay">
          <div className="gyro-modal">
            <div className="gyro-modal-icon">📱</div>
            <h3>Experiencia 3D</h3>
            <p>Activa el sensor de movimiento para ver las fotos en 3D al mover tu iPhone</p>
            <div className="gyro-modal-buttons">
              <button className="gyro-modal-btn-primary" onClick={handleGyroPermission}>
                Activar
              </button>
              <button className="gyro-modal-btn-secondary" onClick={closeGyroModal}>
                Ahora no
              </button>
            </div>
          </div>
        </div>
      )}

      <nav className="navbar">
        <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
          <span className={`hamburger ${menuOpen ? 'open' : ''}`}></span>
        </button>

        <div className={`navbar-menu ${menuOpen ? 'show' : ''}`}>
          <ul className="navbar-links navbar-links-left">
            <li><a href="#logo" onClick={closeMenu}>Inicio</a></li>
            <li><a href="#services" onClick={closeMenu}>Servicios</a></li>
            <li><a href="#trabajos" onClick={closeMenu}>Equipo</a></li>
          </ul>

          <ul className="navbar-links navbar-links-right">
            <li><a href="#gallery" onClick={closeMenu}>Trabajos</a></li>
            <li><a href="#reviews" onClick={closeMenu}>Reviews</a></li>
            <li><a href="#ubicacion" onClick={closeMenu}>Ubicación</a></li>
          </ul>
        </div>

        <div className={`navbar-logo-3d ${menuOpen ? 'hidden-mobile' : ''}`}>
          <EnekoLogo3D url={enekoModelNavbarUrl} />
        </div>

        {menuOpen && <div className="menu-overlay" onClick={closeMenu}></div>}
      </nav>

      <div className="app-root">
        {/* Sección 1: Logo 3D */}
        <section id="logo" className="section section-logo">
          <div className="section-inner section-logo-inner">
            <EnekoLogo3D url={enekoModelSectionUrl} />
          </div>
        </section>

        {/* Sección 2: Servicios */}
        <section id="services" className="section section-services">
          <div className="section-inner">
            <AnimatedSection animation="fade-up">
              <header className="services-header">
                <p className="services-eyebrow">Nuestros servicios</p>
                <h1 className="services-title">
                  <ShinyText
                    text="Servicios"
                    speed={2}
                    delay={0}
                    color="#b5b5b5"
                    shineColor="#ffffff"
                    spread={120}
                    direction="left"
                    yoyo={false}
                    pauseOnHover={false}
                    disabled={false}
                  />
                </h1>
                <p className="services-subtitle">
                  Ofrecemos servicios profesionales de barbería con los mejores productos y técnicas.
                </p>
              </header>
            </AnimatedSection>

            <div className="services-grid">
              <AnimatedSection animation="fade-up" delay={100}>
                <article className="service-card">
                  <div className="service-icon">✂</div>
                  <h3>Corte de Pelo</h3>
                  <p className="service-description">
                    Corte de pelo profesional adaptado a tu estilo. Incluye lavado y acabado.
                  </p>
                  <div className="service-meta">
                    <span className="service-price">14,00 €</span>
                    <span className="service-separator" />
                    <span className="service-time">30 min</span>
                  </div>
                </article>
              </AnimatedSection>

              <AnimatedSection animation="fade-up" delay={200}>
                <div className="service-card-gradient-wrapper">
                  <article className="service-card service-card-featured">
                    <div className="service-badge">Más popular</div>
                    <div className="service-icon">✂</div>
                    <h3>Corte + Arreglo de Barba</h3>
                    <p className="service-description">
                      Servicio completo: corte de pelo premium + perfilado y arreglo de barba.
                    </p>
                    <div className="service-meta">
                      <span className="service-price">24,00 €</span>
                      <span className="service-separator" />
                      <span className="service-time">45 min</span>
                    </div>
                  </article>
                </div>
              </AnimatedSection>

              <AnimatedSection animation="fade-up" delay={300}>
                <article className="service-card">
                  <div className="service-icon">✂</div>
                  <h3>Arreglo de Barba</h3>
                  <p className="service-description">
                    Perfilado de barba con toalla caliente y acabado premium.
                  </p>
                  <div className="service-meta">
                    <span className="service-price">10,00 €</span>
                    <span className="service-separator" />
                    <span className="service-time">15 min</span>
                  </div>
                </article>
              </AnimatedSection>
            </div>

            <AnimatedSection animation="fade-up" delay={400}>
              <div className="services-cta-wrapper">
                <button className="services-cta-button">
                  <ShinyText
                    text="Ver disponibilidad y reservar"
                    speed={2}
                    delay={0}
                    color="#b5b5b5"
                    shineColor="#ffffff"
                    spread={120}
                    direction="left"
                    yoyo={false}
                    pauseOnHover={false}
                    disabled={false}
                  />
                </button>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Sección 3: Trabajos (hero + galería existente) */}
        <section id="trabajos" className="section section-trabajos">
          <div className="section-inner">
            <AnimatedSection animation="fade-up">
              <header className="services-header">
                <p className="services-eyebrow">Nuestro equipo</p>
                <h1 className="services-title">
                  <ShinyText
                    text="Equipo"
                    speed={2}
                    delay={0}
                    color="#b5b5b5"
                    shineColor="#ffffff"
                    spread={120}
                    direction="left"
                    yoyo={false}
                    pauseOnHover={false}
                    disabled={false}
                  />
                </h1>
                <p className="services-subtitle">
                  Conoce a nuestro equipo de barberos profesionales con años de experiencia.
                </p>
              </header>
            </AnimatedSection>

            <main className="app-main">
              <section id="hero" className="hero hero-cards">
                <AnimatedSection animation="fade-up" delay={100}>
                  <TiltedCard
                    imageSrc={fernando}
                    altText="Cliente en peluquería"
                    captionText="Reserva tu cita hoy"
                    containerHeight="320px"
                    containerWidth="320px"
                    imageHeight="320px"
                    imageWidth="320px"
                    rotateAmplitude={30}
                    scaleOnHover={1.15}
                    showMobileWarning={false}
                    showTooltip={true}
                    displayOverlayContent={true}
                    overlayContent={
                      <p className="tilted-card-demo-text">@luisfer12311</p>
                    }
                  />
                </AnimatedSection>

                <AnimatedSection animation="fade-up" delay={200}>
                  <TiltedCard
                    imageSrc={peluqueriaHero}
                    altText="Cliente en peluquería"
                    captionText="Reserva tu cita hoy"
                    containerHeight="320px"
                    containerWidth="320px"
                    imageHeight="320px"
                    imageWidth="320px"
                    rotateAmplitude={30}
                    scaleOnHover={1.15}
                    showMobileWarning={false}
                    showTooltip={true}
                    displayOverlayContent={true}
                    overlayContent={
                      <p className="tilted-card-demo-text">@Enekobarber</p>
                    }
                  />
                </AnimatedSection>

                <AnimatedSection animation="fade-up" delay={300}>
                  <TiltedCard
                    imageSrc={sebas}
                    altText="Cliente en peluquería"
                    captionText="Reserva tu cita hoy"
                    containerHeight="320px"
                    containerWidth="320px"
                    imageHeight="320px"
                    imageWidth="320px"
                    rotateAmplitude={30}
                    scaleOnHover={1.15}
                    showMobileWarning={false}
                    showTooltip={true}
                    displayOverlayContent={true}
                    overlayContent={
                      <p className="tilted-card-demo-text">@B.r_zeba_</p>
                    }
                  />
                </AnimatedSection>
              </section>

              <section id="gallery" className="gallery">
                <AnimatedSection animation="fade-up">
                  <div className="gallery-header">
                    <h2>
                      <ShinyText
                        text="Trabajos domicilio"
                        speed={2}
                        delay={0}
                        color="#b5b5b5"
                        shineColor="#ffffff"
                        spread={120}
                        direction="left"
                        yoyo={false}
                        pauseOnHover={false}
                        disabled={false}
                      />
                    </h2>
                    <p>Una muestra de los estilos que creamos para nuestros clientes.</p>
                  </div>
                </AnimatedSection>

                <div className="gallery-grid">
                  {galleryItems.map((item, index) => (
                    <AnimatedSection key={item.id} animation="scale-up" delay={index * 100}>
                      <TiltedCard
                        imageSrc={
                          item.id === 0
                            ? enekohades
                            : item.id === 1
                            ? crismj
                            : item.id === 2
                            ? noriel
                            : item.id === 3
                            ? deivpr
                            : item.id === 4
                            ? casper
                            : item.id === 5
                            ? polima
                            : item.id === 6
                            ? jquiles
                            : item.id === 7
                            ? yanblock
                            : peluqueriaHero
                        }
                        altText={`Trabajo de peluquería ${item.caption}`}
                        captionText={item.caption}
                        containerHeight="300px"
                        containerWidth="100%"
                        imageHeight="300px"
                        imageWidth="100%"
                        rotateAmplitude={30}
                        scaleOnHover={1.05}
                        showMobileWarning={false}
                        showTooltip={false}
                        displayOverlayContent
                        overlayContent={
                          <p className="tilted-card-demo-text">
                            {item.id === 0
                              ? '@hades66'
                              : item.id === 1
                              ? '@cris_emejota'
                              : item.id === 2
                              ? '@noriel'
                              : item.id === 3
                              ? '@deivpr'
                              : item.id === 4
                              ? '@caspermagico'
                              : item.id === 5
                              ? '@richboywest'
                              : item.id === 6
                              ? '@jquiles'
                              : item.id === 7
                              ? '@yanblockpr'
                              : item.caption}
                          </p>
                        }
                      />
                    </AnimatedSection>
                  ))}
                </div>
              </section>
            </main>
          </div>
        </section>

        <section id="ubicacion" className="section section-location">
          <div className="section-inner">
            <AnimatedSection animation="fade-up">
              <header className="services-header">
                <p className="services-eyebrow">Encuéntranos</p>
                <h1 className="services-title">
                  <ShinyText
                    text="Ubicación y Horarios"
                    speed={2}
                    delay={0}
                    color="#b5b5b5"
                    shineColor="#ffffff"
                    spread={120}
                    direction="left"
                    yoyo={false}
                    pauseOnHover={false}
                    disabled={false}
                  />
                </h1>
              </header>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <div className="location-grid-enhanced">
              <MagicBento 
                textAutoHide={true}
                enableStars
                enableSpotlight
                enableBorderGlow={true}
                enableTilt={false}
                enableMagnetism={false}
                clickEffect
                spotlightRadius={400}
                particleCount={12}
                glowColor="255, 23, 68"
                disableAnimations={false}
              >
                <div className="location-info-enhanced">
                  <div className="location-item">
                    <div className="location-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                    </div>
                    <div className="location-text">
                      <h4>Dirección</h4>
                      <p>ENEKO BARBER, C/ de Luis de Medina, 2, 28805 Alcalá de Henares, Madrid</p>
                    </div>
                  </div>

                  <div className="location-item">
                    <div className="location-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                      </svg>
                    </div>
                    <div className="location-text">
                      <h4>Teléfono</h4>
                      <p><a href="tel:608968152">608 96 81 52</a></p>
                    </div>
                  </div>

                  <div className="location-item">
                    <div className="location-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"/>
                        <polyline points="12 6 12 12 16 14"/>
                      </svg>
                    </div>
                    <div className="location-text">
                      <h4>Horarios</h4>
                      <p>Lunes a Viernes: 10:00 - 14:00 y 16:30 - 20:30</p>
                      <p>Sábados: 10:00 - 14:00</p>
                      <p className="closed">Domingos: Cerrado</p>
                    </div>
                  </div>

                  <div className="location-item">
                    <div className="location-icon instagram-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                      </svg>
                    </div>
                    <div className="location-text">
                      <h4>Instagram</h4>
                      <p><a href="https://www.instagram.com/enekobarber" target="_blank" rel="noreferrer">@enekobarber</a></p>
                    </div>
                  </div>
                </div>
              </MagicBento>

              <div className="location-map-enhanced">
                <iframe
                  title="Ubicación Eneko Barber"
                  src="https://www.google.com/maps?q=ENEKO%20BARBER%2C%20C%2F%20de%20Luis%20de%20Medina%2C%202%2C%2028805%20Alcal%C3%A1%20de%20Henares%2C%20Madrid&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
              />
              </div>
            </div>
            </AnimatedSection>
          </div>
        </section>

        <AnimatedSection animation="fade-up">
          <footer id="contact" className="app-footer section-inner">
            <p>Eneko Barber • Abierto de martes a sábado</p>
          </footer>
        </AnimatedSection>
      </div>
    </>
  )
}

export default App
