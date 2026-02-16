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
  const [gyroEnabled, setGyroEnabled] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(0, springValues);
  const rotateY = useSpring(0, springValues);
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
    try {
      const checkMobile = () => {
        const mobile = window.matchMedia('(max-width: 768px)').matches || 
                       'ontouchstart' in window ||
                       navigator.maxTouchPoints > 0;
        setIsMobile(mobile);
        
        // Android - habilitar giroscopio directamente
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
        
        if (mobile && !isIOS) {
          setGyroEnabled(true);
        }
      };
      
      checkMobile();
      window.addEventListener('resize', checkMobile);
      
      // Escuchar evento de permiso concedido desde el modal
      const handlePermissionGranted = () => {
        setGyroEnabled(true);
      };
      window.addEventListener('gyroPermissionGranted', handlePermissionGranted);
      
      return () => {
        window.removeEventListener('resize', checkMobile);
        window.removeEventListener('gyroPermissionGranted', handlePermissionGranted);
      };
    } catch (e) {
      console.log('Mobile detection error:', e);
    }
  }, []);

  // Manejar eventos del giroscopio
  useEffect(() => {
    if (!isMobile || !gyroEnabled) return;

    let initialBeta = null;
    let initialGamma = null;

    const handleOrientation = (event) => {
      try {
        const { beta, gamma } = event;
        
        if (beta === null || gamma === null) return;

        if (initialBeta === null) {
          initialBeta = beta;
          initialGamma = gamma;
        }

        let relativeBeta = Math.max(-25, Math.min(25, beta - initialBeta));
        let relativeGamma = Math.max(-25, Math.min(25, gamma - initialGamma));

        const rotationX = (relativeBeta / 25) * rotateAmplitude;
        const rotationY = (relativeGamma / 25) * rotateAmplitude;

        rotateX.set(-rotationX);
        rotateY.set(rotationY);
      } catch (e) {
        // Silently fail
      }
    };

    window.addEventListener('deviceorientation', handleOrientation, true);

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, [isMobile, gyroEnabled, rotateAmplitude, rotateX, rotateY]);

  function handleMouse(e) {
    if (!ref.current || isMobile) return;

    try {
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
    } catch (e) {
      // Silently fail
    }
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
