/* eslint-disable react/no-unknown-property */
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, useGLTF } from '@react-three/drei';
import { Suspense, useEffect, useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';

function EnekoLogoModel({ url }) {
  const group = useRef(null);
  const { scene } = useGLTF(url);

  // Centrar el modelo en el origen para que rote sobre su centro
  useLayoutEffect(() => {
    if (!scene) return;
    const box = new THREE.Box3().setFromObject(scene);
    const center = new THREE.Vector3();
    box.getCenter(center);
    scene.position.sub(center); // centro en (0,0,0)

    // Orientación base neutra: dejamos al modelo tal cual y el grupo arranca sin inclinación
    if (group.current) {
      group.current.rotation.set(0, 0, 0);
    }
  }, [scene]);

  // Rotación lenta constante alrededor del eje Y (sin inclinar en X/Z)
  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.3; // velocidad suave
  });

  return (
    <group ref={group} rotation={[0, 0, 0]}>
      <primitive object={scene} />
    </group>
  );
}

THREE.ColorManagement.enabled = true;

export default function EnekoLogo3D({ url }) {
  // Pre-cargamos el modelo para que pueda usarse en varios Canvas sin parpadeos
  useEffect(() => {
    useGLTF.preload(url);
  }, [url]);

  return (
    <div style={{ width: '100%', maxWidth: 520, aspectRatio: '1 / 1', margin: '0 auto' }}>
      <Canvas
        camera={{ position: [0, 0, 1.6], fov: 45 }}
        gl={{ antialias: true }}
      >
        {/* Luz ambiental suave pero constante para que nunca quede a oscuras */}
        <ambientLight intensity={0.9} />

        {/* Luz frontal más suave para que los brillos no quemen el metal */}
        <directionalLight position={[0, 0, 4]} intensity={0.9} />

        {/* Luz de relleno desde arriba muy suave, solo para levantar sombras */}
        <directionalLight position={[3, 5, 5]} intensity={0.4} />

        {/* Environment reflection algo más neutro para un metal menos extremo */}
        <Environment preset="warehouse" background={false} />

        {/* Modelo, protegido con Suspense por si el GLTF tarda en cargar */}
        <Suspense fallback={null}>
          <EnekoLogoModel url={url} />
        </Suspense>
      </Canvas>
    </div>
  );
}
