export const CAROUSEL_CONFIG = {
  platformRadius: 5,
  platformHeight: 0.5,
  roofHeight: 6,
  roofRadius: 5.5,
  centralPoleRadius: 0.3,
  centralPoleHeight: 7,
  horseCount: 6,
  horseRadius: 3.8,
  horseBaseHeight: 1.2,
  horseBounceAmplitude: 0.8,
  horseBounceFrequency: 1.5,
  rotationSpeed: 0.15,
  lightCount: 24,
  lightRadius: 5.2,
  lightHeight: 5.6,
};

export const HORSE_COLORS = [
  { body: '#E74C3C', saddle: '#8B4513', mane: '#2C3E50' },
  { body: '#3498DB', saddle: '#DAA520', mane: '#1A1A2E' },
  { body: '#2ECC71', saddle: '#8B008B', mane: '#2C3E50' },
  { body: '#F39C12', saddle: '#2C3E50', mane: '#8B4513' },
  { body: '#9B59B6', saddle: '#FFD700', mane: '#2C3E50' },
  { body: '#E91E63', saddle: '#00BCD4', mane: '#1A1A2E' },
];

export const SCENE_THEMES = {
  day: {
    background: '#87CEEB',
    ambientColor: '#FFFFFF',
    ambientIntensity: 0.6,
    directionalColor: '#FFF8DC',
    directionalIntensity: 1.0,
    fogColor: '#B0E0E6',
    fogDensity: 0.02,
    lightColor: '#FFD700',
    lightIntensity: 0.8,
    platformColor: '#DEB887',
    roofColor: '#8B0000',
    poleColor: '#DAA520',
    particles: false,
  },
  night: {
    background: '#0A0A2A',
    ambientColor: '#4169E1',
    ambientIntensity: 0.3,
    directionalColor: '#483D8B',
    directionalIntensity: 0.4,
    fogColor: '#191970',
    fogDensity: 0.03,
    lightColor: '#FFA500',
    lightIntensity: 1.5,
    platformColor: '#654321',
    roofColor: '#4B0082',
    poleColor: '#B8860B',
    particles: true,
  },
};

export const LIGHT_SHOW_COLORS = [
  '#FF0000',
  '#FF4500',
  '#FFD700',
  '#00FF00',
  '#00BFFF',
  '#8A2BE2',
  '#FF1493',
  '#FF6347',
];

export const STORY_PHASES = [
  {
    text: '很久以前，在一座被星光笼罩的小镇上，有一座古老的旋转木马。每当夜晚降临，木马们便会轻轻晃动，仿佛在等待什么……',
    scenePhase: 'reading' as const,
  },
  {
    text: '木马中最年长的那匹红色木马，脖子上曾挂着一枚金色铃铛。铃铛声清脆悦耳，据说能实现骑乘者的愿望。可有一天，铃铛 mysteriously 消失了……',
    scenePhase: 'reading' as const,
  },
  {
    text: '从此，旋转木马失去了往日的欢愉，灯光暗淡，音乐低沉。镇上的孩子们都说，夜深人静时能听到木马轻轻的叹息声……',
    scenePhase: 'reading' as const,
  },
  {
    text: '直到那个满月之夜——一阵微风吹过，红色木马脖颈上竟泛起淡淡的金色光芒！那枚丢失的铃铛，正一点一点地重新凝聚成形……',
    scenePhase: 'bellGlow' as const,
  },
  {
    text: '铃铛归位的那一刻，一束圣洁的光从顶棚倾泻而下，照亮了整座旋转木马！所有的木马都仰起了头，仿佛在迎接这失而复得的奇迹……',
    scenePhase: 'spotlight' as const,
  },
  {
    text: '铃铛重新响起，旋转木马焕发新生！夜晚的灯光为它献上一场绚烂的灯光秀，庆祝这个失而复得的奇迹！',
    scenePhase: 'complete' as const,
  },
];

export type SceneTheme = keyof typeof SCENE_THEMES;
