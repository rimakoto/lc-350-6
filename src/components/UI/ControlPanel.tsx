import { useState } from 'react';
import { Sun, Moon, Play, Pause, Lightbulb, LightbulbOff, RotateCcw, Settings, X, ChevronUp, ChevronDown } from 'lucide-react';
import { useSceneStore } from '@/store/useSceneStore';

export const ControlPanel = () => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [showSettings, setShowSettings] = useState(false);

  const {
    theme,
    toggleTheme,
    rotationSpeed,
    setRotationSpeed,
    bounceSpeed,
    setBounceSpeed,
    lightsEnabled,
    toggleLights,
    autoRotate,
    toggleAutoRotate,
    resetSettings,
  } = useSceneStore();

  return (
    <div className="fixed top-4 right-4 z-10">
      <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 overflow-hidden transition-all duration-300">
        <div
          className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-white/5 transition-colors"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg">
              <span className="text-white text-sm">🎠</span>
            </div>
            <span className="text-white font-semibold text-sm tracking-wide">
              旋转木马
            </span>
          </div>
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 text-white/70" />
          ) : (
            <ChevronDown className="w-4 h-4 text-white/70" />
          )}
        </div>

        {isExpanded && (
          <div className="px-4 pb-4 space-y-3">
            <button
              onClick={toggleTheme}
              className="w-full flex items-center justify-between px-4 py-2.5 bg-gradient-to-r from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30 rounded-xl border border-white/10 transition-all group"
            >
              <div className="flex items-center gap-3">
                {theme === 'day' ? (
                  <Sun className="w-5 h-5 text-amber-400" />
                ) : (
                  <Moon className="w-5 h-5 text-indigo-300" />
                )}
                <span className="text-white text-sm font-medium">
                  {theme === 'day' ? '日间模式' : '夜间模式'}
                </span>
              </div>
              <div className="w-10 h-6 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 relative transition-colors">
                <div
                  className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-md transition-transform ${
                    theme === 'night' ? 'translate-x-5' : 'translate-x-1'
                  }`}
                />
              </div>
            </button>

            <div className="flex gap-2">
              <button
                onClick={toggleAutoRotate}
                className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border transition-all ${
                  autoRotate
                    ? 'bg-green-500/20 border-green-400/30 text-green-300'
                    : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                }`}
              >
                {autoRotate ? (
                  <Play className="w-4 h-4" />
                ) : (
                  <Pause className="w-4 h-4" />
                )}
                <span className="text-xs font-medium">
                  {autoRotate ? '旋转中' : '已暂停'}
                </span>
              </button>

              <button
                onClick={toggleLights}
                className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border transition-all ${
                  lightsEnabled
                    ? 'bg-amber-500/20 border-amber-400/30 text-amber-300'
                    : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                }`}
              >
                {lightsEnabled ? (
                  <Lightbulb className="w-4 h-4" />
                ) : (
                  <LightbulbOff className="w-4 h-4" />
                )}
                <span className="text-xs font-medium">
                  {lightsEnabled ? '灯光开' : '灯光关'}
                </span>
              </button>
            </div>

            <button
              onClick={() => setShowSettings(!showSettings)}
              className="w-full flex items-center justify-between px-4 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all"
            >
              <div className="flex items-center gap-3">
                <Settings className="w-4 h-4 text-white/70" />
                <span className="text-white/90 text-sm font-medium">
                  高级设置
                </span>
              </div>
              {showSettings ? (
                <X className="w-4 h-4 text-white/70" />
              ) : (
                <ChevronDown className="w-4 h-4 text-white/70" />
              )}
            </button>

            {showSettings && (
              <div className="space-y-4 pt-2 animate-in slide-in-from-top duration-300">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-white/70 text-xs font-medium">
                      转盘速度
                    </label>
                    <span className="text-amber-300 text-xs font-mono">
                      {rotationSpeed.toFixed(2)}x
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={rotationSpeed}
                    onChange={(e) =>
                      setRotationSpeed(parseFloat(e.target.value))
                    }
                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-400"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-white/70 text-xs font-medium">
                      起伏速度
                    </label>
                    <span className="text-amber-300 text-xs font-mono">
                      {bounceSpeed.toFixed(1)}Hz
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="3"
                    step="0.1"
                    value={bounceSpeed}
                    onChange={(e) =>
                      setBounceSpeed(parseFloat(e.target.value))
                    }
                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-400"
                  />
                </div>

                <button
                  onClick={resetSettings}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-white/70 hover:text-white transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span className="text-sm font-medium">重置设置</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
