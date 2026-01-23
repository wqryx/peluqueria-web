import './App.css'
import TiltedCard from './components/TiltedCard'
import EnekoLogo3D from './components/EnekoLogo3D'
import ShinyText from './components/ShinyText'
import MagicBento from './components/MagicBento'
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
  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo">Eneko Barber</div>

        <div className="navbar-logo-3d">
          <EnekoLogo3D url={enekoModelNavbarUrl} />
        </div>

        <ul className="navbar-links">
          <li><a href="#hero">Inicio</a></li>
          <li><a href="#services">Servicios</a></li>
          <li><a href="#gallery">Trabajos</a></li>
          <li><a href="#contact">Contacto</a></li>
        </ul>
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

            <div className="services-grid">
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
            </div>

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
          </div>
        </section>

        {/* Sección 3: Trabajos (hero + galería existente) */}
        <section id="trabajos" className="section section-trabajos">
          <div className="section-inner">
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

            <main className="app-main">
              <section id="hero" className="hero hero-cards">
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
              </section>

              <section id="gallery" className="gallery">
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

                <div className="gallery-grid">
                  {galleryItems.map((item) => (
                    <TiltedCard
                      key={item.id}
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
                  ))}
                </div>
              </section>
            </main>
          </div>
        </section>

        <section id="ubicacion" className="section section-location">
          <div className="section-inner">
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

            <div className="location-grid">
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
                <div className="magic-bento-card__content">
                  <p><strong>Dirección:</strong> ENEKO BARBER, C/ de Luis de Medina, 2, 28805 Alcalá de Henares, Madrid</p>
                  <p><strong>Teléfono:</strong> <a href="tel:608968152">608 96 81 52</a></p>
                  <p>
                    <strong>Horarios:</strong> De lunes a viernes de 10:00 a 14:00 y de 16:30 a 20:30,
                    sábados de 10:00 a 14:00 y domingos cerrado.
                  </p>
                  <p>
                    <strong>Redes sociales:</strong> Instagram <a href="https://www.instagram.com/enekobarber" target="_blank" rel="noreferrer">@enekobarber</a>
                  </p>
                </div>
              </MagicBento>

              <div className="location-map">
                <iframe
                  title="Ubicación Eneko Barber"
                  src="https://www.google.com/maps?q=ENEKO%20BARBER%2C%20C%2F%20de%20Luis%20de%20Medina%2C%202%2C%2028805%20Alcal%C3%A1%20de%20Henares%2C%20Madrid&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            </div>
          </div>
        </section>

        <footer id="contact" className="app-footer section-inner">
          <p>Eneko Barber • Abierto de martes a sábado</p>
        </footer>
      </div>
    </>
  )
}

export default App
