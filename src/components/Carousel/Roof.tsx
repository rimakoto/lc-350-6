import { useMemo } from 'react';
import { CAROUSEL_CONFIG } from '@/utils/constants';
import { useCurrentTheme, useSceneStore } from '@/store/useSceneStore';

export const Roof = () => {
  const theme = useCurrentTheme();
  const { spotlightIntensity, lightShowEnabled, lightShowPhase } = useSceneStore();

  const poles = useMemo(() => {
    const p: { angle: number; x: number; z: number }[] = [];
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      p.push({
        angle,
        x: Math.cos(angle) * (CAROUSEL_CONFIG.roofRadius - 0.3),
        z: Math.sin(angle) * (CAROUSEL_CONFIG.roofRadius - 0.3),
      });
    }
    return p;
  }, []);

  const decorations = useMemo(() => {
    const d: { angle: number; x: number; z: number }[] = [];
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      d.push({
        angle,
        x: Math.cos(angle) * CAROUSEL_CONFIG.roofRadius,
        z: Math.sin(angle) * CAROUSEL_CONFIG.roofRadius,
      });
    }
    return d;
  }, []);

  return (
    <group>
      <mesh position={[0, CAROUSEL_CONFIG.roofHeight + 1, 0]} castShadow>
        <coneGeometry
          args={[CAROUSEL_CONFIG.roofRadius + 0.5, 2.5, 32]}
        />
        <meshStandardMaterial
          color={theme.roofColor}
          metalness={0.3}
          roughness={0.5}
        />
      </mesh>

      <mesh position={[0, CAROUSEL_CONFIG.roofHeight + 0.3, 0]}>
        <cylinderGeometry
          args={[
            CAROUSEL_CONFIG.roofRadius + 0.8,
            CAROUSEL_CONFIG.roofRadius + 0.5,
            0.4,
            64,
          ]}
        />
        <meshStandardMaterial
          color="#FFD700"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      <mesh position={[0, CAROUSEL_CONFIG.roofHeight + 2.3, 0]}>
        <cylinderGeometry args={[0.4, 0.6, 0.3, 32]} />
        <meshStandardMaterial
          color="#FFD700"
          metalness={1}
          roughness={0}
          emissive="#FFD700"
          emissiveIntensity={0.2}
        />
      </mesh>

      <mesh position={[0, CAROUSEL_CONFIG.roofHeight + 2.6, 0]}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial
          color="#FFD700"
          metalness={1}
          roughness={0}
          emissive="#FFD700"
          emissiveIntensity={0.4}
        />
      </mesh>

      {poles.map((pole, i) => (
        <mesh
          key={i}
          position={[pole.x, CAROUSEL_CONFIG.roofHeight / 2 + 0.5, pole.z]}
          rotation={[0, pole.angle, 0]}
          castShadow
        >
          <cylinderGeometry
            args={[0.08, 0.08, CAROUSEL_CONFIG.roofHeight - 0.5, 8]}
          />
          <meshStandardMaterial
            color="#FFD700"
            metalness={0.95}
            roughness={0.05}
          />
        </mesh>
      ))}

      {decorations.map((deco, i) => (
        <group key={i} position={[deco.x, CAROUSEL_CONFIG.roofHeight + 0.2, deco.z]}>
          <mesh
            position={[0, -0.15, 0]}
            rotation={[Math.PI / 2, 0, deco.angle]}
          >
            <torusGeometry args={[0.1, 0.03, 8, 16]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#FFD700' : '#FF6B6B'}
              metalness={0.9}
              roughness={0.1}
            />
          </mesh>
          <mesh position={[0, -0.4, 0]}>
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshStandardMaterial
              color="#FFD700"
              metalness={1}
              roughness={0}
              emissive="#FFD700"
              emissiveIntensity={0.3}
            />
          </mesh>
        </group>
      ))}

      <mesh position={[0, CAROUSEL_CONFIG.roofHeight - 0.1, 0]}>
        <torusGeometry args={[CAROUSEL_CONFIG.roofRadius - 0.5, 0.15, 16, 64]} />
        <meshStandardMaterial
          color="#FFD700"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      <mesh position={[0, CAROUSEL_CONFIG.roofHeight + 0.8, 0]}>
        <torusGeometry args={[CAROUSEL_CONFIG.roofRadius - 1, 0.1, 16, 64]} />
        <meshStandardMaterial
          color="#DAA520"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {(spotlightIntensity > 0 || lightShowEnabled) && (
        <group position={[0, CAROUSEL_CONFIG.roofHeight, 0]}>
          <spotLight
            position={[0, 0.5, 0]}
            target-position={[0, -CAROUSEL_CONFIG.roofHeight, 0]}
            color={lightShowEnabled ? '#FFFFFF' : '#FFE4B5'}
            intensity={lightShowEnabled ? (lightShowPhase === 'peak' ? 5 : 3) : spotlightIntensity}
            angle={Math.PI / 6}
            penumbra={0.5}
            distance={20}
            decay={2}
            castShadow
          />
          <mesh position={[0, 0.3, 0]}>
            <coneGeometry args={[0.3, 0.5, 16, 1, true]} />
            <meshStandardMaterial
              color="#FFFFFF"
              emissive={lightShowEnabled ? '#AADDFF' : '#FFE4B5'}
              emissiveIntensity={lightShowEnabled ? 1.5 : spotlightIntensity * 0.5}
              transparent
              opacity={0.3}
              side={2}
            />
          </mesh>
          <mesh position={[0, -1, 0]}>
            <cylinderGeometry args={[0.01, 1.5, 2, 16, 1, true]} />
            <meshStandardMaterial
              color={lightShowEnabled ? '#AADDFF' : '#FFE4B5'}
              emissive={lightShowEnabled ? '#AADDFF' : '#FFE4B5'}
              emissiveIntensity={lightShowEnabled ? 0.8 : spotlightIntensity * 0.3}
              transparent
              opacity={0.15}
              side={2}
            />
          </mesh>
        </group>
      )}
    </group>
  );
};
