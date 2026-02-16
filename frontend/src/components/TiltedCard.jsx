import { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import './TiltedCard.css';

const springValues = {
  damping: 30,
  stiffness: 100,
  mass: 2
};

// Variable global para compartir el estado del giroscopio entre todas las tarjetas
let globalGyroEnabled = false;
let globalGyroListeners = [];

export default function TiltedCard({
  imageSrc,
  altText = 'Tilted card image',
  captionText = '',
  containerHeight = '300px',
  containerWidth = '100%',
  imageHeight = '300px',
  imageWidth = '300px',
  scaleOnHover = 1.1,
  rotateAmplitude = 14,
  showMobileWarning = false,
  showTooltip = true,
  overlayContent = null,
  displayOverlayContent = false
}) {
  const ref = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [gyroEnabled, setGyroEnabled] = useState(globalGyroEnabled);
  const [needsPermission, setNeedsPermission] = useState(false);

  const x = useMotionValue();
  const y = useMotionValue();
  const rotateX = useSpring(useMotionValue(0), springValues);
  const rotateY = useSpring(useMotionValue(0), springValues);
  const scale = useSpring(1, springValues);
  const opacity = useSpring(0);
  const rotateFigcaption = useSpring(0, {
    stiffness: 350,
    damping: 30,
    mass: 1
  });

  const [lastY, setLastY] = useState(0);

  // Detectar si es móvil
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.matchMedia('(max-width: 768px)').matches || 
                     'ontouchstart' in window ||
                     navigator.maxTouchPoints > 0;
      setIsMobile(mobile);
      
      // Verificar si necesita permiso (iOS 13+)
      if (mobile && typeof DeviceOrientationEvent !== 'undefined' && 
          typeof DeviceOrientationEvent.requestPermission === 'function') {
        setNeedsPermission(true);
      } else if (mobile) {
        // Android - habilitar directamente
        setGyroEnabled(true);
        globalGyroEnabled = true;
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // Suscribirse a cambios globales del giroscopio
    const updateGyro = (enabled) => setGyroEnabled(enabled);
    globalGyroListeners.push(updateGyro);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
      globalGyroListeners = globalGyroListeners.filter(l => l !== updateGyro);
    };
  }, []);

  // Manejar eventos del giroscopio
  useEffect(() => {
    if (!isMobile || !gyroEnabled) return;

    let initialBeta = null;
    let initialGamma = null;

    const handleOrientation = (event) => {
      let { beta, gamma } = event;
      
      if (beta === null || gamma === null) return;

      // Establecer posición inicial en el primer evento
      if (initialBeta === null) {
        initialBeta = beta;
        initialGamma = gamma;
      }

      // Calcular el desplazamiento relativo a la posición inicial
      let relativeBeta = beta - initialBeta;
      let relativeGamma = gamma - initialGamma;

      // Limitar el rango de movimiento
      relativeBeta = Math.max(-25, Math.min(25, relativeBeta));
      relativeGamma = Math.max(-25, Math.min(25, relativeGamma));

      // Aplicar rotación
      const rotationX = (relativeBeta / 25) * rotateAmplitude;
      const rotationY = (relativeGamma / 25) * rotateAmplitude;

      rotateX.set(-rotationX);
      rotateY.set(rotationY);
    };

    window.addEventListener('deviceorientation', handleOrientation, true);

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, [isMobile, gyroEnabled, rotateAmplitude, rotateX, rotateY]);

  // Función para solicitar permiso en iOS
  const requestGyroPermission = async () => {
    if (typeof DeviceOrientationEvent !== 'undefined' && 
        typeof DeviceOrientationEvent.requestPermission === 'function') {
      try {
        const permission = await DeviceOrientationEvent.requestPermission();
        if (permission === 'granted') {
          setGyroEnabled(true);
          globalGyroEnabled = true;
          setNeedsPermission(false);
          // Notificar a todas las tarjetas
          globalGyroListeners.forEach(listener => listener(true));
        }
      } catch (error) {
        console.log('Error requesting permission:', error);
      }
    }
  };

  function handleMouse(e) {
    if (!ref.current || isMobile) return;

    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;

    const rotationX = (offsetY / (rect.height / 2)) * -rotateAmplitude;
    const rotationY = (offsetX / (rect.width / 2)) * rotateAmplitude;

    rotateX.set(rotationX);
    rotateY.set(rotationY);

    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);

    const velocityY = offsetY - lastY;
    rotateFigcaption.set(-velocityY * 0.6);
    setLastY(offsetY);
  }

  function handleMouseEnter() {
    if (isMobile) return;
    scale.set(scaleOnHover);
    opacity.set(1);
  }

  function handleMouseLeave() {
    if (isMobile) return;
    opacity.set(0);
    scale.set(1);
    rotateX.set(0);
    rotateY.set(0);
    rotateFigcaption.set(0);
  }

  return (
    <figure
      ref={ref}
      className="tilted-card-figure"
      style={{
        height: containerHeight,
        width: containerWidth
      }}
      onMouseMove={handleMouse}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Botón para activar giroscopio en iOS */}
      {isMobile && needsPermission && !gyroEnabled && (
        <button 
          className="gyro-permission-btn"
          onClick={requestGyroPermission}
        >
          Toca para activar efecto 3D
        </button>
      )}

      {showMobileWarning && !isMobile && (
        <div className="tilted-card-mobile-alert">
          Este efecto está optimizado para escritorio. Prueba en una pantalla grande.
        </div>
      )}

      <motion.div
        className="tilted-card-inner"
        style={{
          width: imageWidth,
          height: imageHeight,
          rotateX,
          rotateY,
          scale: isMobile ? 1 : scale
        }}
      >
        <motion.img
          src={imageSrc}
          alt={altText}
          className="tilted-card-img"
          style={{
            width: imageWidth,
            height: imageHeight
          }}
        />

        {displayOverlayContent && overlayContent && (
          <motion.div className="tilted-card-overlay">{overlayContent}</motion.div>
        )}
      </motion.div>

      {showTooltip && !isMobile && (
        <motion.figcaption
          className="tilted-card-caption"
          style={{
            x,
            y,
            opacity,
            rotate: rotateFigcaption
          }}
        >
          {captionText}
        </motion.figcaption>
      )}
    </figure>
  );
}
