import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CAROUSEL_CONFIG } from '@/utils/constants';
import { useSceneStore } from '@/store/useSceneStore';

export const useCarouselRotation = () => {
  const groupRef = useRef<THREE.Group>(null);
  const { rotationSpeed, autoRotate, lightShowEnabled, lightShowPhase } = useSceneStore();

  useFrame((_, delta) => {
    if (groupRef.current && autoRotate) {
      const speed = lightShowEnabled
        ? rotationSpeed * (lightShowPhase === 'peak' ? 2.5 : 1.5)
        : rotationSpeed;
      groupRef.current.rotation.y += speed * delta;
    }
  });

  return groupRef;
};

export const useHorseBounce = (index: number, total: number) => {
  const horseRef = useRef<THREE.Group>(null);
  const { bounceSpeed, lightShowEnabled, lightShowPhase } = useSceneStore();
  const phase = useMemo(() => (index / total) * Math.PI * 2, [index, total]);

  useFrame((state) => {
    if (horseRef.current) {
      const time = state.clock.getElapsedTime();
      const speed = lightShowEnabled
        ? bounceSpeed * (lightShowPhase === 'peak' ? 2 : 1.3)
        : bounceSpeed;
      const amplitude = lightShowEnabled
        ? CAROUSEL_CONFIG.horseBounceAmplitude * (lightShowPhase === 'peak' ? 1.5 : 1.2)
        : CAROUSEL_CONFIG.horseBounceAmplitude;
      const bounce =
        Math.sin(time * speed + phase) * amplitude;
      horseRef.current.position.y =
        CAROUSEL_CONFIG.horseBaseHeight + bounce;
    }
  });

  return horseRef;
};

export const useLightFlicker = (index: number) => {
  const lightRef = useRef<THREE.PointLight>(null);
  const { lightsEnabled } = useSceneStore();
  const baseIntensity = useMemo(() => 0.8 + Math.random() * 0.4, []);

  useFrame((state) => {
    if (lightRef.current) {
      const time = state.clock.getElapsedTime();
      const flicker = Math.sin(time * 3 + index * 0.5) * 0.2 + 0.8;
      lightRef.current.intensity = lightsEnabled
        ? baseIntensity * flicker
        : 0;
    }
  });

  return lightRef;
};

export const useLightShowPhaseManager = () => {
  const { lightShowEnabled, lightShowPhase, setLightShowPhase } = useSceneStore();
  const startTimeRef = useRef<number | null>(null);

  useFrame((state) => {
    if (!lightShowEnabled) {
      startTimeRef.current = null;
      return;
    }

    if (startTimeRef.current === null) {
      startTimeRef.current = state.clock.getElapsedTime();
    }

    const elapsed = state.clock.getElapsedTime() - startTimeRef.current;

    if (elapsed < 3) {
      if (lightShowPhase !== 'starting') setLightShowPhase('starting');
    } else if (elapsed < 15) {
      if (lightShowPhase !== 'peak') setLightShowPhase('peak');
    } else if (elapsed < 20) {
      if (lightShowPhase !== 'ending') setLightShowPhase('ending');
    } else {
      startTimeRef.current = state.clock.getElapsedTime();
    }
  });
};

export const useStorySceneEffects = () => {
  const { storyPhase, bellGlowIntensity, spotlightIntensity, setBellGlowIntensity, setSpotlightIntensity } = useSceneStore();

  useFrame((state) => {
    if (storyPhase === 'bellGlow') {
      const time = state.clock.getElapsedTime();
      const pulse = Math.sin(time * 2) * 0.3 + 0.7;
      setBellGlowIntensity(2.0 * pulse);
    } else if (storyPhase === 'spotlight') {
      const time = state.clock.getElapsedTime();
      const pulse = Math.sin(time * 1.5) * 0.2 + 0.8;
      setBellGlowIntensity(2.0 * pulse);
      setSpotlightIntensity(3.0 * pulse);
    }
  });
};

export const useParticles = (count: number) => {
  const particlesRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = Math.random() * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (particlesRef.current) {
      const time = state.clock.getElapsedTime();
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] += Math.sin(time * 0.5 + i) * 0.002;
        if (positions[i * 3 + 1] > 20) positions[i * 3 + 1] = 0;
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return { particlesRef, positions };
};
