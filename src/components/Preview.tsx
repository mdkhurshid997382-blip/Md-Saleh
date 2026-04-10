import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Maximize2, Volume2 } from 'lucide-react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';

interface PreviewProps {
  currentTime: number;
  duration: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onSeek: (time: number) => void;
}

export const Preview: React.FC<PreviewProps> = ({
  currentTime,
  duration,
  isPlaying,
  onTogglePlay,
  onSeek,
}) => {
  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    const ms = Math.floor((time % 1) * 100);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col h-full bg-black relative overflow-hidden group">
      {/* Video Viewport */}
      <div className="flex-1 flex items-center justify-center bg-[#0a0a0a] relative">
        <div className="aspect-video w-[90%] bg-[#1a1a1a] rounded-lg shadow-2xl flex items-center justify-center border border-white/5 overflow-hidden">
          <div className="text-white/10 flex flex-col items-center">
            <div className="w-24 h-24 rounded-full border-4 border-dashed border-current animate-spin-slow mb-4" />
            <span className="text-xs font-mono uppercase tracking-widest">Preview Engine Active</span>
          </div>
          
          {/* Mock Video Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Controls Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex flex-col gap-3 max-w-4xl mx-auto">
          {/* Progress Slider */}
          <Slider
            value={[currentTime]}
            max={duration}
            step={0.01}
            onValueChange={(val) => onSeek(Array.isArray(val) ? val[0] : val)}
            className="cursor-pointer"
          />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="text-white/70 hover:text-white" onClick={() => onSeek(0)}>
                <SkipBack className="w-4 h-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white"
                onClick={onTogglePlay}
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
              </Button>
              <Button variant="ghost" size="icon" className="text-white/70 hover:text-white">
                <SkipForward className="w-4 h-4" />
              </Button>
              <div className="ml-4 font-mono text-xs text-white/60">
                <span className="text-white">{formatTime(currentTime)}</span>
                <span className="mx-1">/</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 w-32">
                <Volume2 className="w-4 h-4 text-white/60" />
                <Slider defaultValue={[80]} max={100} step={1} />
              </div>
              <Button variant="ghost" size="icon" className="text-white/70 hover:text-white">
                <Maximize2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
