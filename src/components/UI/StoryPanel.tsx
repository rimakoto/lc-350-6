import { useState, useEffect, useCallback, useRef } from 'react';
import { BookOpen, ChevronRight, Sparkles, X } from 'lucide-react';
import { useSceneStore } from '@/store/useSceneStore';
import { STORY_PHASES } from '@/utils/constants';

export const StoryPanel = () => {
  const {
    storyPhase,
    storyStep,
    lightShowEnabled,
    startStory,
    advanceStory,
    startLightShow,
    stopLightShow,
    resetStoryAndShow,
    setTheme,
  } = useSceneStore();

  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showStory, setShowStory] = useState(false);
  const [awaitingLightShow, setAwaitingLightShow] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const skippedRef = useRef(false);

  const currentPhase = STORY_PHASES[storyStep];
  const fullText = currentPhase?.text || '';
  const isLastStep = storyStep >= STORY_PHASES.length - 1;

  useEffect(() => {
    if (storyPhase === 'idle') {
      setShowStory(false);
      setDisplayedText('');
      setAwaitingLightShow(false);
      return;
    }
    setShowStory(true);
  }, [storyPhase]);

  useEffect(() => {
    if (!showStory || !fullText) return;

    skippedRef.current = false;
    setDisplayedText('');
    setIsTyping(true);

    let index = 0;
    const id = setInterval(() => {
      if (skippedRef.current) return;
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(id);
        intervalRef.current = null;
      }
    }, 50);

    intervalRef.current = id;

    return () => {
      clearInterval(id);
      intervalRef.current = null;
    };
  }, [storyStep, showStory, fullText]);

  useEffect(() => {
    if (awaitingLightShow && !isTyping) {
      const timer = setTimeout(() => {
        startLightShow();
        setAwaitingLightShow(false);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [awaitingLightShow, isTyping, startLightShow]);

  const handleStartStory = useCallback(() => {
    setTheme('night');
    startStory();
  }, [setTheme, startStory]);

  const handleNext = useCallback(() => {
    if (isTyping) {
      skippedRef.current = true;
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setDisplayedText(fullText);
      setIsTyping(false);
      return;
    }

    if (isLastStep) {
      setAwaitingLightShow(true);
      return;
    }

    advanceStory();
  }, [isTyping, fullText, isLastStep, advanceStory]);

  const handleClose = useCallback(() => {
    skippedRef.current = true;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setAwaitingLightShow(false);
    resetStoryAndShow();
  }, [resetStoryAndShow]);

  const handleStopShow = useCallback(() => {
    stopLightShow();
  }, [stopLightShow]);

  if (storyPhase === 'idle' && !lightShowEnabled) {
    return (
      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-20">
        <button
          onClick={handleStartStory}
          className="group flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-amber-500/20 via-yellow-500/20 to-orange-500/20 hover:from-amber-500/30 hover:via-yellow-500/30 hover:to-orange-500/30 backdrop-blur-xl rounded-2xl border border-amber-400/30 shadow-lg shadow-amber-500/10 transition-all duration-300 hover:scale-105"
        >
          <BookOpen className="w-5 h-5 text-amber-300 group-hover:text-amber-200 transition-colors" />
          <span className="text-amber-200 font-medium text-sm">
            开启故事模式
          </span>
          <Sparkles className="w-4 h-4 text-amber-400/60 group-hover:text-amber-300 transition-colors animate-pulse" />
        </button>
      </div>
    );
  }

  if (lightShowEnabled) {
    return (
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-20">
        <div className="flex items-center gap-3 px-6 py-3 bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10">
          <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
          <span className="text-white/80 text-sm font-medium">
            🎉 夜间灯光秀进行中
          </span>
          <button
            onClick={handleStopShow}
            className="ml-2 p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="w-3.5 h-3.5 text-white/70" />
          </button>
        </div>
      </div>
    );
  }

  if (!showStory) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-20 w-[90%] max-w-2xl">
      <div className="bg-black/50 backdrop-blur-xl rounded-2xl border border-amber-400/20 shadow-2xl shadow-amber-500/10 overflow-hidden">
        <div className="px-5 pt-4 pb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span className="text-amber-300 text-xs font-semibold tracking-wider uppercase">
              丢失的木马铃铛
            </span>
          </div>
          <div className="flex items-center gap-1">
            {STORY_PHASES.map((_, i) => (
              <div
                key={i}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  i <= storyStep
                    ? 'bg-amber-400 scale-100'
                    : 'bg-white/20 scale-75'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="px-5 pb-3 min-h-[60px]">
          <p className="text-white/90 text-sm leading-relaxed font-light">
            {displayedText}
            {isTyping && (
              <span className="inline-block w-0.5 h-4 bg-amber-400 ml-0.5 animate-pulse align-middle" />
            )}
          </p>
        </div>

        <div className="px-5 pb-4 flex items-center justify-between">
          <button
            onClick={handleClose}
            className="text-white/40 hover:text-white/70 text-xs transition-colors"
          >
            退出故事
          </button>
          <button
            onClick={handleNext}
            disabled={awaitingLightShow}
            className="flex items-center gap-1.5 px-4 py-2 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/30 rounded-xl text-amber-300 text-sm font-medium transition-all hover:scale-105 disabled:opacity-40 disabled:hover:scale-100"
          >
            {isTyping ? '跳过' : isLastStep ? '观看灯光秀' : '继续'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
