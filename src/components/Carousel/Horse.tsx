import { useHorseBounce } from '@/hooks/useAnimation';
import { CAROUSEL_CONFIG } from '@/utils/constants';
import { useSceneStore } from '@/store/useSceneStore';

interface HorseProps {
  index: number;
  total: number;
  color: { body: string; saddle: string; mane: string };
}

export const Horse = ({ index, total, color }: HorseProps) => {
  const horseRef = useHorseBounce(index, total);
  const { bellGlowIntensity, lightShowEnabled } = useSceneStore();
  const angle = (index / total) * Math.PI * 2;
  const x = Math.cos(angle) * CAROUSEL_CONFIG.horseRadius;
  const z = Math.sin(angle) * CAROUSEL_CONFIG.horseRadius;
  const isRedHorse = index === 0;
  const bellEmissive = isRedHorse ? bellGlowIntensity : (lightShowEnabled ? 0.5 : 0);
  const bellEmissiveColor = isRedHorse ? '#FFD700' : (lightShowEnabled ? '#FFA500' : '#FFD700');

  return (
    <group ref={horseRef} position={[x, CAROUSEL_CONFIG.horseBaseHeight, z]}>
      <group rotation={[0, -angle + Math.PI / 2, 0]}>
        <mesh position={[0, 0.6, 0]} castShadow>
          <capsuleGeometry args={[0.35, 1.2, 8, 16]} />
          <meshStandardMaterial
            color={color.body}
            metalness={0.3}
            roughness={0.4}
          />
        </mesh>

        <mesh position={[0.6, 1.2, 0]} rotation={[0, 0, -0.3]} castShadow>
          <capsuleGeometry args={[0.25, 0.8, 8, 16]} />
          <meshStandardMaterial
            color={color.body}
            metalness={0.3}
            roughness={0.4}
          />
        </mesh>

        <mesh position={[0.75, 1.5, 0]} rotation={[0, 0, -0.5]} castShadow>
          <boxGeometry args={[0.4, 0.35, 0.3]} />
          <meshStandardMaterial
            color={color.body}
            metalness={0.3}
            roughness={0.4}
          />
        </mesh>

        <mesh position={[0.9, 1.6, 0]}>
          <coneGeometry args={[0.08, 0.3, 8]} />
          <meshStandardMaterial
            color={color.mane}
            metalness={0.1}
            roughness={0.8}
          />
        </mesh>

        <mesh position={[0.85, 1.55, 0.12]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>

        <mesh position={[0.85, 1.55, -0.12]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>

        <mesh position={[0.1, 1.1, 0]} rotation={[0.3, 0, 0]} castShadow>
          <boxGeometry args={[0.6, 0.15, 0.45]} />
          <meshStandardMaterial
            color={color.saddle}
            metalness={0.2}
            roughness={0.6}
          />
        </mesh>

        <mesh position={[0.1, 1.22, 0]}>
          <torusGeometry args={[0.25, 0.03, 8, 16, Math.PI]} />
          <meshStandardMaterial
            color="#FFD700"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        <mesh position={[0.7, 1.05, 0.25]} castShadow>
          <capsuleGeometry args={[0.04, 0.4, 4, 8]} />
          <meshStandardMaterial
            color={color.mane}
            metalness={0.1}
            roughness={0.8}
          />
        </mesh>

        <mesh position={[0.7, 1.05, -0.25]} castShadow>
          <capsuleGeometry args={[0.04, 0.4, 4, 8]} />
          <meshStandardMaterial
            color={color.mane}
            metalness={0.1}
            roughness={0.8}
          />
        </mesh>

        <mesh position={[-0.2, 0.1, 0.15]} rotation={[0.2, 0, 0]} castShadow>
          <capsuleGeometry args={[0.06, 0.5, 4, 8]} />
          <meshStandardMaterial
            color={color.body}
            metalness={0.3}
            roughness={0.4}
          />
        </mesh>

        <mesh position={[-0.2, 0.1, -0.15]} rotation={[0.2, 0, 0]} castShadow>
          <capsuleGeometry args={[0.06, 0.5, 4, 8]} />
          <meshStandardMaterial
            color={color.body}
            metalness={0.3}
            roughness={0.4}
          />
        </mesh>

        <mesh position={[0.4, 0.1, 0.15]} rotation={[-0.2, 0, 0]} castShadow>
          <capsuleGeometry args={[0.06, 0.5, 4, 8]} />
          <meshStandardMaterial
            color={color.body}
            metalness={0.3}
            roughness={0.4}
          />
        </mesh>

        <mesh position={[0.4, 0.1, -0.15]} rotation={[-0.2, 0, 0]} castShadow>
          <capsuleGeometry args={[0.06, 0.5, 4, 8]} />
          <meshStandardMaterial
            color={color.body}
            metalness={0.3}
            roughness={0.4}
          />
        </mesh>

        <mesh position={[-0.65, 0.7, 0]} castShadow>
          <capsuleGeometry args={[0.03, 0.4, 4, 8]} />
          <meshStandardMaterial
            color={color.mane}
            metalness={0.1}
            roughness={0.8}
          />
        </mesh>

        <mesh position={[-0.85, 0.5, 0]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial
            color={color.mane}
            metalness={0.1}
            roughness={0.8}
          />
        </mesh>

        <mesh position={[0, 2.5, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 2.5, 8]} />
          <meshStandardMaterial
            color="#FFD700"
            metalness={0.95}
            roughness={0.05}
          />
        </mesh>

        <mesh position={[0, 3.8, 0]}>
          <torusGeometry args={[0.08, 0.04, 8, 16]} />
          <meshStandardMaterial
            color="#FFD700"
            metalness={1}
            roughness={0}
            emissive={bellEmissiveColor}
            emissiveIntensity={bellEmissive}
          />
        </mesh>

        <mesh position={[0, 3.6, 0]}>
          <sphereGeometry args={[0.1, 12, 12]} />
          <meshStandardMaterial
            color={isRedHorse ? '#FFD700' : '#DAA520'}
            metalness={0.9}
            roughness={0.1}
            emissive={bellEmissiveColor}
            emissiveIntensity={bellEmissive}
          />
        </mesh>

        {isRedHorse && bellGlowIntensity > 0 && (
          <pointLight
            position={[0, 3.6, 0]}
            color="#FFD700"
            intensity={bellGlowIntensity * 2}
            distance={5}
            decay={2}
          />
        )}

        <mesh position={[0, 1.5, 0]}>
          <torusGeometry args={[0.1, 0.03, 8, 16]} />
          <meshStandardMaterial
            color="#FFD700"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        <mesh position={[0, 1.8, 0]}>
          <torusGeometry args={[0.1, 0.03, 8, 16]} />
          <meshStandardMaterial
            color="#FFD700"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        <mesh position={[0.15, 1.15, 0.22]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshStandardMaterial
            color="#FFD700"
            metalness={1}
            roughness={0}
          />
        </mesh>

        <mesh position={[0.15, 1.15, -0.22]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshStandardMaterial
            color="#FFD700"
            metalness={1}
            roughness={0}
          />
        </mesh>

        <mesh position={[-0.05, 1.15, 0.22]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshStandardMaterial
            color="#FFD700"
            metalness={1}
            roughness={0}
          />
        </mesh>

        <mesh position={[-0.05, 1.15, -0.22]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshStandardMaterial
            color="#FFD700"
            metalness={1}
            roughness={0}
          />
        </mesh>
      </group>
    </group>
  );
};
