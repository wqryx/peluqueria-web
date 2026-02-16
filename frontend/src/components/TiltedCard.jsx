import { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import './TiltedCard.css';

const springValues = {
  damping: 30,
  stiffness: 100,
  mass: 2
};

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
  const [gyroPermission, setGyroPermission] = useState(false);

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
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Solicitar permiso y configurar giroscopio en móviles
  useEffect(() => {
    if (!isMobile) return;

    let permissionGranted = false;

    const requestPermission = async () => {
      // Para iOS 13+ necesitamos pedir permiso explícito
      if (typeof DeviceOrientationEvent !== 'undefined' && 
          typeof DeviceOrientationEvent.requestPermission === 'function') {
        try {
          const permission = await DeviceOrientationEvent.requestPermission();
          permissionGranted = permission === 'granted';
          setGyroPermission(permissionGranted);
        } catch (error) {
          console.log('Error requesting device orientation permission:', error);
          permissionGranted = false;
        }
      } else {
        // Android y otros navegadores no necesitan permiso explícito
        permissionGranted = true;
        setGyroPermission(true);
      }
    };

    // Intentar obtener permiso automáticamente o al primer toque
    const handleFirstInteraction = () => {
      requestPermission();
      document.removeEventListener('touchstart', handleFirstInteraction);
    };

    // En Android, intentar directamente
    if (typeof DeviceOrientationEvent !== 'undefined' && 
        typeof DeviceOrientationEvent.requestPermission !== 'function') {
      setGyroPermission(true);
    } else {
      document.addEventListener('touchstart', handleFirstInteraction, { once: true });
    }

    return () => {
      document.removeEventListener('touchstart', handleFirstInteraction);
    };
  }, [isMobile]);

  // Manejar eventos del giroscopio
  useEffect(() => {
    if (!isMobile || !gyroPermission) return;

    let initialBeta = null;
    let initialGamma = null;

    const handleOrientation = (event) => {
      const { beta, gamma } = event;
      
      if (beta === null || gamma === null) return;

      // Establecer posición inicial en el primer evento
      if (initialBeta === null) {
        initialBeta = beta;
        initialGamma = gamma;
      }

      // Calcular el desplazamiento relativo a la posición inicial
      const relativeBeta = beta - initialBeta;
      const relativeGamma = gamma - initialGamma;

      // Limitar el rango de movimiento y aplicar amplitud
      const clampedBeta = Math.max(-30, Math.min(30, relativeBeta));
      const clampedGamma = Math.max(-30, Math.min(30, relativeGamma));

      // Aplicar rotación basada en la orientación del dispositivo
      // Beta: inclinación adelante/atrás (-180 a 180)
      // Gamma: inclinación izquierda/derecha (-90 a 90)
      const rotationX = (clampedBeta / 30) * rotateAmplitude;
      const rotationY = (clampedGamma / 30) * rotateAmplitude;

      rotateX.set(-rotationX);
      rotateY.set(rotationY);
    };

    window.addEventListener('deviceorientation', handleOrientation);

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [isMobile, gyroPermission, rotateAmplitude, rotateX, rotateY]);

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

  // Manejar toque en móvil para solicitar permiso en iOS
  function handleTouch() {
    if (!isMobile) return;
    
    if (typeof DeviceOrientationEvent !== 'undefined' && 
        typeof DeviceOrientationEvent.requestPermission === 'function' &&
        !gyroPermission) {
      DeviceOrientationEvent.requestPermission()
        .then(permission => {
          setGyroPermission(permission === 'granted');
        })
        .catch(console.error);
    }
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
      onTouchStart={handleTouch}
    >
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
