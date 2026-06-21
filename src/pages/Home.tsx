import { MousePointer, ZoomIn, Move } from 'lucide-react';
import { Scene } from '@/components/Scene';
import { ControlPanel } from '@/components/UI/ControlPanel';
import { StoryPanel } from '@/components/UI/StoryPanel';
import { useCurrentTheme } from '@/store/useSceneStore';

const Home = () => {
  const theme = useCurrentTheme();

  return (
    <div className="w-full h-full relative overflow-hidden">
      <Scene />

      <ControlPanel />

      <StoryPanel />

      <div className="fixed top-4 left-4 z-10">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-white drop-shadow-lg animate-float">
          <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 bg-clip-text text-transparent animate-glow">
            梦幻旋转木马
          </span>
        </h1>
        <p className="text-white/70 text-sm mt-2 max-w-xs">
          彩绘木马随转盘缓缓旋转，上下起伏，灯光闪烁...
        </p>
      </div>

      <div className="fixed bottom-4 left-4 z-10">
        <div className="bg-black/30 backdrop-blur-md rounded-xl px-4 py-3 border border-white/10">
          <p className="text-white/80 text-xs font-medium mb-2">操作指南</p>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-white/60 text-xs">
              <MousePointer className="w-3.5 h-3.5 text-amber-400" />
              <span>拖拽旋转视角</span>
            </div>
            <div className="flex items-center gap-2 text-white/60 text-xs">
              <ZoomIn className="w-3.5 h-3.5 text-amber-400" />
              <span>滚轮缩放</span>
            </div>
            <div className="flex items-center gap-2 text-white/60 text-xs">
              <Move className="w-3.5 h-3.5 text-amber-400" />
              <span>右键平移</span>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-4 right-4 z-10">
        <div className="bg-black/30 backdrop-blur-md rounded-xl px-4 py-2 border border-white/10">
          <p className="text-white/50 text-xs">
            3D Carousel Experience
          </p>
        </div>
      </div>

      <div
        className="fixed inset-0 pointer-events-none transition-opacity duration-1000"
        style={{
          background: `radial-gradient(ellipse at center, transparent 0%, ${theme.fogColor}40 100%)`,
        }}
      />
    </div>
  );
};

export default Home;
