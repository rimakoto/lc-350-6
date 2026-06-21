import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, SMAA } from '@react-three/postprocessing';
import { useCurrentTheme, useSceneStore } from '@/store/useSceneStore';
import { useLightShowPhaseManager, useStorySceneEffects } from '@/hooks/useAnimation';
import { Carousel3D } from './Carousel/Carousel3D';

const SceneEffects = () => {
  useLightShowPhaseManager();
  useStorySceneEffects();
  return null;
};

export const Scene = () => {
  const theme = useCurrentTheme();
  const { autoRotate, lightShowEnabled, storyPhase } = useSceneStore();

  const bloomIntensity = lightShowEnabled ? 2.5 : (storyPhase === 'spotlight' ? 2.0 : 1.5);

  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [15, 8, 15], fov: 50 }}
        shadows
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
      >
        <color attach="background" args={[theme.background]} />
        <fog attach="fog" args={[theme.fogColor, 10, 50]} />

        <ambientLight
          color={theme.ambientColor}
          intensity={theme.ambientIntensity}
        />

        <directionalLight
          color={theme.directionalColor}
          intensity={theme.directionalIntensity}
          position={[10, 20, 10]}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-far={50}
          shadow-camera-left={-15}
          shadow-camera-right={15}
          shadow-camera-top={15}
          shadow-camera-bottom={-15}
        />

        <directionalLight
          color={theme.directionalColor}
          intensity={theme.directionalIntensity * 0.5}
          position={[-10, 10, -10]}
        />

        <pointLight
          color={theme.lightColor}
          intensity={theme.lightIntensity * 0.5}
          position={[0, 5, 0]}
          distance={20}
        />

        <SceneEffects />
        <Carousel3D />

        <ContactShadows
          position={[0, -0.1, 0]}
          opacity={0.4}
          scale={30}
          blur={2}
          far={10}
          color="#000000"
        />

        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          minDistance={6}
          maxDistance={35}
          minPolarAngle={0.2}
          maxPolarAngle={Math.PI / 2 - 0.05}
          autoRotate={autoRotate}
          autoRotateSpeed={0.5}
          enablePan={true}
        />

        <EffectComposer>
          <Bloom
            luminanceThreshold={0.2}
            luminanceSmoothing={0.9}
            intensity={bloomIntensity}
            mipmapBlur
          />
          <Vignette eskil={false} offset={0.1} darkness={0.5} />
          <SMAA />
        </EffectComposer>
      </Canvas>
    </div>
  );
};
