import { create } from 'zustand';
import { SceneTheme, SCENE_THEMES, CAROUSEL_CONFIG, STORY_PHASES } from '@/utils/constants';

export type StoryPhase = 'idle' | 'reading' | 'bellGlow' | 'spotlight' | 'complete';
export type LightShowPhase = 'off' | 'starting' | 'peak' | 'ending';

interface SceneState {
  theme: SceneTheme;
  rotationSpeed: number;
  bounceSpeed: number;
  lightsEnabled: boolean;
  autoRotate: boolean;
  storyPhase: StoryPhase;
  storyStep: number;
  lightShowPhase: LightShowPhase;
  lightShowEnabled: boolean;
  bellGlowIntensity: number;
  spotlightIntensity: number;
  setTheme: (theme: SceneTheme) => void;
  toggleTheme: () => void;
  setRotationSpeed: (speed: number) => void;
  setBounceSpeed: (speed: number) => void;
  toggleLights: () => void;
  toggleAutoRotate: () => void;
  resetSettings: () => void;
  startStory: () => void;
  advanceStory: () => void;
  setStoryPhase: (phase: StoryPhase) => void;
  startLightShow: () => void;
  stopLightShow: () => void;
  setLightShowPhase: (phase: LightShowPhase) => void;
  setBellGlowIntensity: (intensity: number) => void;
  setSpotlightIntensity: (intensity: number) => void;
  resetStoryAndShow: () => void;
}

export const useSceneStore = create<SceneState>((set, get) => ({
  theme: 'day',
  rotationSpeed: CAROUSEL_CONFIG.rotationSpeed,
  bounceSpeed: CAROUSEL_CONFIG.horseBounceFrequency,
  lightsEnabled: true,
  autoRotate: true,
  storyPhase: 'idle',
  storyStep: 0,
  lightShowPhase: 'off',
  lightShowEnabled: false,
  bellGlowIntensity: 0,
  spotlightIntensity: 0,

  setTheme: (theme) => set({ theme }),

  toggleTheme: () => {
    const current = get().theme;
    set({ theme: current === 'day' ? 'night' : 'day' });
  },

  setRotationSpeed: (speed) => set({ rotationSpeed: speed }),

  setBounceSpeed: (speed) => set({ bounceSpeed: speed }),

  toggleLights: () => set((state) => ({ lightsEnabled: !state.lightsEnabled })),

  toggleAutoRotate: () => set((state) => ({ autoRotate: !state.autoRotate })),

  resetSettings: () =>
    set({
      rotationSpeed: CAROUSEL_CONFIG.rotationSpeed,
      bounceSpeed: CAROUSEL_CONFIG.horseBounceFrequency,
      lightsEnabled: true,
      autoRotate: true,
    }),

  startStory: () => set({ storyPhase: 'reading', storyStep: 0 }),

  advanceStory: () => {
    const { storyStep } = get();
    const nextStep = storyStep + 1;
    if (nextStep >= STORY_PHASES.length) {
      set({ storyPhase: 'complete', storyStep: STORY_PHASES.length - 1 });
    } else {
      const phase = STORY_PHASES[nextStep].scenePhase;
      set({ storyStep: nextStep, storyPhase: phase });
      if (phase === 'bellGlow') {
        set({ bellGlowIntensity: 2.0 });
      } else if (phase === 'spotlight') {
        set({ bellGlowIntensity: 2.0, spotlightIntensity: 3.0 });
      } else if (phase === 'complete') {
        set({ bellGlowIntensity: 0, spotlightIntensity: 0, lightShowEnabled: true, lightShowPhase: 'starting' });
      }
    }
  },

  setStoryPhase: (phase) => set({ storyPhase: phase }),

  startLightShow: () => set({ lightShowEnabled: true, lightShowPhase: 'starting' }),

  stopLightShow: () => set({ lightShowEnabled: false, lightShowPhase: 'off' }),

  setLightShowPhase: (phase) => set({ lightShowPhase: phase }),

  setBellGlowIntensity: (intensity) => set({ bellGlowIntensity: intensity }),

  setSpotlightIntensity: (intensity) => set({ spotlightIntensity: intensity }),

  resetStoryAndShow: () => set({
    storyPhase: 'idle',
    storyStep: 0,
    lightShowPhase: 'off',
    lightShowEnabled: false,
    bellGlowIntensity: 0,
    spotlightIntensity: 0,
  }),
}));

export const useCurrentTheme = () => {
  const theme = useSceneStore((state) => state.theme);
  return SCENE_THEMES[theme];
};
