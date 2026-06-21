import { useCarouselRotation, useParticles } from '@/hooks/useAnimation';
import { CAROUSEL_CONFIG, HORSE_COLORS } from '@/utils/constants';
import { useCurrentTheme } from '@/store/useSceneStore';
import { Platform } from './Platform';
import { Horse } from './Horse';
import { Roof } from './Roof';
import { Lights } from './Lights';

export const Carousel3D = () => {
  const rotatingGroupRef = useCarouselRotation();
  const theme = useCurrentTheme();
  const { particlesRef, positions } = useParticles(500);

  return (
    <group>
      {theme.particles && (
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={positions.length / 3}
              array={positions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.1}
            color="#FFD700"
            transparent
            opacity={0.8}
            sizeAttenuation
          />
        </points>
      )}

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
        <circleGeometry args={[15, 64]} />
        <meshStandardMaterial
          color={theme.background}
          transparent
          opacity={0.3}
        />
      </mesh>

      <mesh position={[0, -0.15, 0]} receiveShadow>
        <cylinderGeometry args={[15, 15, 0.1, 64]} />
        <meshStandardMaterial
          color={theme.fogColor}
          roughness={0.9}
        />
      </mesh>

      <group ref={rotatingGroupRef}>
        <Platform />

        {Array.from({ length: CAROUSEL_CONFIG.horseCount }).map((_, i) => (
          <Horse
            key={i}
            index={i}
            total={CAROUSEL_CONFIG.horseCount}
            color={HORSE_COLORS[i % HORSE_COLORS.length]}
          />
        ))}

        <Roof />
        <Lights />
      </group>
    </group>
  );
};
