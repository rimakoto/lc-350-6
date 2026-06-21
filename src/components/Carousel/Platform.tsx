import { useMemo } from 'react';
import { CAROUSEL_CONFIG } from '@/utils/constants';
import { useCurrentTheme } from '@/store/useSceneStore';

export const Platform = () => {
  const theme = useCurrentTheme();

  const decorations = useMemo(() => {
    const decos: { angle: number; x: number; z: number }[] = [];
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      decos.push({
        angle,
        x: Math.cos(angle) * (CAROUSEL_CONFIG.platformRadius - 0.3),
        z: Math.sin(angle) * (CAROUSEL_CONFIG.platformRadius - 0.3),
      });
    }
    return decos;
  }, []);

  return (
    <group>
      <mesh position={[0, CAROUSEL_CONFIG.platformHeight / 2, 0]} receiveShadow>
        <cylinderGeometry
          args={[
            CAROUSEL_CONFIG.platformRadius,
            CAROUSEL_CONFIG.platformRadius,
            CAROUSEL_CONFIG.platformHeight,
            64,
          ]}
        />
        <meshStandardMaterial color={theme.platformColor} roughness={0.6} />
      </mesh>

      <mesh position={[0, CAROUSEL_CONFIG.platformHeight + 0.05, 0]}>
        <cylinderGeometry
          args={[
            CAROUSEL_CONFIG.platformRadius - 0.1,
            CAROUSEL_CONFIG.platformRadius - 0.1,
            0.1,
            64,
          ]}
        />
        <meshStandardMaterial
          color="#FFD700"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry
          args={[
            CAROUSEL_CONFIG.platformRadius + 0.2,
            CAROUSEL_CONFIG.platformRadius + 0.3,
            0.2,
            64,
          ]}
        />
        <meshStandardMaterial
          color={theme.poleColor}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {decorations.map((deco, i) => (
        <mesh
          key={i}
          position={[deco.x, CAROUSEL_CONFIG.platformHeight + 0.15, deco.z]}
          rotation={[Math.PI / 2, 0, deco.angle]}
        >
          <torusGeometry args={[0.15, 0.05, 8, 16]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#FFD700' : '#B8860B'}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      ))}

      <mesh
        position={[0, CAROUSEL_CONFIG.centralPoleHeight / 2, 0]}
        castShadow
      >
        <cylinderGeometry
          args={[
            CAROUSEL_CONFIG.centralPoleRadius,
            CAROUSEL_CONFIG.centralPoleRadius,
            CAROUSEL_CONFIG.centralPoleHeight,
            32,
          ]}
        />
        <meshStandardMaterial
          color={theme.poleColor}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      <mesh position={[0, CAROUSEL_CONFIG.centralPoleHeight + 0.2, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color="#FFD700"
          metalness={1}
          roughness={0}
          emissive="#FFD700"
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
};
