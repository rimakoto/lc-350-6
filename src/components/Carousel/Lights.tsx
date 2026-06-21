import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CAROUSEL_CONFIG, LIGHT_SHOW_COLORS } from '@/utils/constants';
import { useCurrentTheme, useSceneStore } from '@/store/useSceneStore';

interface LightProps {
  index: number;
  angle: number;
}

const SingleLight = ({ index, angle }: LightProps) => {
  const lightRef = useRef<THREE.PointLight>(null);
  const bulbRef = useRef<THREE.Mesh>(null);
  const innerBulbRef = useRef<THREE.Mesh>(null);
  const theme = useCurrentTheme();
  const { lightsEnabled, lightShowEnabled, lightShowPhase } = useSceneStore();
  const baseIntensity = useMemo(() => 0.8 + Math.random() * 0.4, []);
  const showColorRef = useRef(new THREE.Color('#FFD700'));

  const x = Math.cos(angle) * CAROUSEL_CONFIG.lightRadius;
  const z = Math.sin(angle) * CAROUSEL_CONFIG.lightRadius;

  useFrame((state) => {
    if (!lightRef.current) return;
    const time = state.clock.getElapsedTime();

    if (lightShowEnabled) {
      const totalLights = CAROUSEL_CONFIG.lightCount;
      const waveOffset = (index / totalLights) * Math.PI * 2;
      const waveSpeed = lightShowPhase === 'peak' ? 4 : 2;
      const wave = Math.sin(time * waveSpeed + waveOffset);

      const colorIndex = Math.floor((time * 1.5 + index * 0.3) % LIGHT_SHOW_COLORS.length);
      const nextColorIndex = (colorIndex + 1) % LIGHT_SHOW_COLORS.length;
      const colorLerp = ((time * 1.5 + index * 0.3) % LIGHT_SHOW_COLORS.length) - colorIndex;

      const c1 = new THREE.Color(LIGHT_SHOW_COLORS[colorIndex]);
      const c2 = new THREE.Color(LIGHT_SHOW_COLORS[nextColorIndex]);
      showColorRef.current.copy(c1).lerp(c2, colorLerp);

      lightRef.current.color.copy(showColorRef.current);
      const intensityMult = lightShowPhase === 'peak' ? 2.5 : lightShowPhase === 'starting' ? 1.5 : 1.8;
      lightRef.current.intensity = (0.5 + wave * 0.5) * intensityMult;

      if (bulbRef.current) {
        (bulbRef.current.material as THREE.MeshStandardMaterial).color.copy(showColorRef.current);
        (bulbRef.current.material as THREE.MeshStandardMaterial).emissive.copy(showColorRef.current);
        (bulbRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 1.0 + wave * 0.5;
      }
      if (innerBulbRef.current) {
        (innerBulbRef.current.material as THREE.MeshStandardMaterial).emissive.copy(showColorRef.current);
        (innerBulbRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 1.5 + wave * 0.5;
      }
    } else {
      const flicker = Math.sin(time * 3 + index * 0.5) * 0.2 + 0.8;
      lightRef.current.intensity = lightsEnabled ? baseIntensity * flicker : 0;
      lightRef.current.color.set(theme.lightColor);

      if (bulbRef.current) {
        (bulbRef.current.material as THREE.MeshStandardMaterial).color.set(theme.lightColor);
        (bulbRef.current.material as THREE.MeshStandardMaterial).emissive.set(theme.lightColor);
        (bulbRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.8;
      }
      if (innerBulbRef.current) {
        (innerBulbRef.current.material as THREE.MeshStandardMaterial).emissive.set('#FFFFFF');
        (innerBulbRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 1;
      }
    }
  });

  return (
    <group position={[x, CAROUSEL_CONFIG.lightHeight, z]}>
      <pointLight
        ref={lightRef}
        color={theme.lightColor}
        intensity={theme.lightIntensity}
        distance={8}
        decay={2}
      />
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.08, 0.1, 0.3, 12]} />
        <meshStandardMaterial
          color="#FFD700"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      <mesh ref={bulbRef} position={[0, -0.05, 0]}>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshStandardMaterial
          color={theme.lightColor}
          emissive={theme.lightColor}
          emissiveIntensity={0.8}
          transparent
          opacity={0.9}
        />
      </mesh>
      <mesh ref={innerBulbRef} position={[0, -0.05, 0]}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#FFFFFF"
          emissiveIntensity={1}
          transparent
          opacity={0.95}
        />
      </mesh>
    </group>
  );
};

export const Lights = () => {
  const lights = useMemo(() => {
    const l: { index: number; angle: number }[] = [];
    for (let i = 0; i < CAROUSEL_CONFIG.lightCount; i++) {
      l.push({
        index: i,
        angle: (i / CAROUSEL_CONFIG.lightCount) * Math.PI * 2,
      });
    }
    return l;
  }, []);

  return (
    <group>
      {lights.map((light) => (
        <SingleLight key={light.index} {...light} />
      ))}
    </group>
  );
};
