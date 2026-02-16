/* eslint-disable react/no-unknown-property */
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, useGLTF } from '@react-three/drei';
import { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function EnekoLogoModel({ url }) {
  const group = useRef(null);
  const { scene } = useGLTF(url);

  useLayoutEffect(() => {
    try {
      if (!scene) return;
      const box = new THREE.Box3().setFromObject(scene);
      const center = new THREE.Vector3();
      box.getCenter(center);
      scene.position.sub(center);

      if (group.current) {
        group.current.rotation.set(0, 0, 0);
      }
    } catch (e) {
      console.log('Model layout error:', e);
    }
  }, [scene]);

  useFrame((_, delta) => {
    try {
      if (!group.current) return;
      group.current.rotation.y += delta * 0.3;
    } catch (e) {
      // Silently fail
    }
  });

  return (
    <group ref={group} rotation={[0, 0, 0]}>
      <primitive object={scene} />
    </group>
  );
}

THREE.ColorManagement.enabled = true;

// Fallback component when 3D doesn't work
function LogoFallback({ isNavbar }) {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      fontWeight: 800,
      fontSize: isNavbar ? '1.2rem' : '2.5rem',
      color: '#ff1744',
      textShadow: '0 0 20px rgba(255, 23, 68, 0.5)',
      letterSpacing: '0.1em'
    }}>
      ENEKO
    </div>
  );
}

export default function EnekoLogo3D({ url, isNavbar = false }) {
  const [showFallback, setShowFallback] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Check WebGL support
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setShowFallback(true);
        return;
      }
      
      // Preload model
      useGLTF.preload(url);
      
      // Set timeout for fallback if loading takes too long
      const timeout = setTimeout(() => {
        if (!isLoaded) {
          setShowFallback(true);
        }
      }, 5000);
      
      return () => clearTimeout(timeout);
    } catch (e) {
      setShowFallback(true);
    }
  }, [url, isLoaded]);

  if (showFallback) {
    return (
      <div style={{ width: '100%', maxWidth: isNavbar ? 200 : 520, aspectRatio: '1 / 1', margin: '0 auto' }}>
        <LogoFallback isNavbar={isNavbar} />
      </div>
    );
  }

  return (
    <div style={{ width: '100%', maxWidth: isNavbar ? 200 : 520, aspectRatio: '1 / 1', margin: '0 auto' }}>
      <Canvas
        camera={{ position: [0, 0, 1.6], fov: 45 }}
        gl={{ 
          antialias: true, 
          powerPreference: 'default',
          failIfMajorPerformanceCaveat: false,
          alpha: true
        }}
        onCreated={({ gl }) => {
          try {
            gl.setClearColor(0x000000, 0);
            setIsLoaded(true);
          } catch (e) {
            setShowFallback(true);
          }
        }}
        onError={() => setShowFallback(true)}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[0, 0, 4]} intensity={0.9} />
        <directionalLight position={[3, 5, 5]} intensity={0.4} />
        <Environment preset="warehouse" background={false} />

        <Suspense fallback={null}>
          <EnekoLogoModel url={url} />
        </Suspense>
      </Canvas>
    </div>
  );
}
