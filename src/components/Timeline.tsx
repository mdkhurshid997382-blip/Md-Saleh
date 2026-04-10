import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { Clip, Track, Effect } from '../types';
import { ScrollArea } from './ui/scroll-area';
import { cn } from '@/lib/utils';
import { Wand2, Layers } from 'lucide-react';

interface TimelineProps {
  currentTime: number;
  duration: number;
  tracks: Track[];
  clips: Clip[];
  onTimeChange: (time: number) => void;
  onAddClip: (mediaId: string, trackId: number, timelineStart: number) => void;
  onApplyEffect: (clipId: string, effect: Effect) => void;
  zoom: number;
}

export const Timeline: React.FC<TimelineProps> = ({
  currentTime,
  duration,
  tracks,
  clips,
  onTimeChange,
  onAddClip,
  onApplyEffect,
  zoom,
}) => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const tracksRef = useRef<HTMLDivElement>(null);
  const pixelsPerSecond = 20 * zoom;

  const handleTimelineClick = (e: React.MouseEvent) => {
    if (!timelineRef.current) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left + timelineRef.current.scrollLeft;
    const newTime = Math.max(0, Math.min(duration, x / pixelsPerSecond));
    onTimeChange(newTime);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  const handleTrackDrop = (e: React.DragEvent, trackId: number) => {
    e.preventDefault();
    const type = e.dataTransfer.getData('type');
    const id = e.dataTransfer.getData('id');

    if (type === 'media' && tracksRef.current) {
      const rect = tracksRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left + tracksRef.current.scrollLeft - 32; // 32 is track label width
      const timelineStart = Math.max(0, x / pixelsPerSecond);
      onAddClip(id, trackId, timelineStart);
    }
  };

  const handleClipDrop = (e: React.DragEvent, clipId: string) => {
    e.preventDefault();
    e.stopPropagation(); // Prevent track drop from firing
    const type = e.dataTransfer.getData('type');
    const id = e.dataTransfer.getData('id');
    const extra = e.dataTransfer.getData('extra');

    if (type === 'effect') {
      const effectData = JSON.parse(extra);
      onApplyEffect(clipId, {
        id: id,
        name: id,
        type: effectData.type
      });
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#151619] border-t border-white/10 select-none">
      {/* Time Ruler */}
      <div 
        className="h-8 border-b border-white/5 relative overflow-hidden"
        ref={timelineRef}
        onClick={handleTimelineClick}
      >
        <div 
          className="absolute top-0 left-0 h-full flex items-end pb-1"
          style={{ width: duration * pixelsPerSecond }}
        >
          {Array.from({ length: Math.ceil(duration) + 1 }).map((_, i) => (
            <div 
              key={i} 
              className="absolute flex flex-col items-center"
              style={{ left: i * pixelsPerSecond }}
            >
              <div className={cn("w-px bg-white/20", i % 5 === 0 ? "h-3" : "h-1.5")} />
              {i % 5 === 0 && (
                <span className="text-[9px] text-white/40 mt-0.5 font-mono">
                  {i}s
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Tracks Area */}
      <ScrollArea className="flex-1">
        <div 
          ref={tracksRef}
          className="relative" 
          style={{ width: duration * pixelsPerSecond }}
        >
          {tracks.map((track) => (
            <div 
              key={track.id} 
              onDragOver={handleDragOver}
              onDrop={(e) => handleTrackDrop(e, track.id)}
              className="h-16 border-b border-white/5 flex items-center relative group"
            >
              {/* Track Label */}
              <div className="sticky left-0 z-20 w-32 h-full bg-[#151619]/90 backdrop-blur-sm border-r border-white/5 flex items-center px-3 text-[10px] uppercase tracking-wider text-white/40 font-medium">
                {track.name}
              </div>

              {/* Clips on this track */}
              {clips
                .filter((clip) => clip.trackId === track.id)
                .map((clip) => (
                  <motion.div
                    key={clip.id}
                    layoutId={clip.id}
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleClipDrop(e, clip.id)}
                    className={cn(
                      "absolute h-12 rounded-md border flex flex-col justify-center px-2 overflow-hidden cursor-move transition-all",
                      track.type === 'video' 
                        ? "bg-blue-500/20 border-blue-500/40 text-blue-200" 
                        : "bg-green-500/20 border-green-500/40 text-green-200",
                      "hover:ring-2 hover:ring-white/20"
                    )}
                    style={{
                      left: clip.timelineStart * pixelsPerSecond,
                      width: (clip.endTime - clip.startTime) * pixelsPerSecond,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-medium truncate">Clip {clip.id.slice(0, 4)}</span>
                      <div className="flex gap-1">
                        {clip.effects?.map((eff, idx) => (
                          <div key={idx} className="w-3 h-3 rounded-full bg-white/20 flex items-center justify-center">
                            {eff.type === 'color' ? <Wand2 className="w-2 h-2" /> : <Layers className="w-2 h-2" />}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-0.5 mt-1">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div key={i} className="h-1 w-1 rounded-full bg-current opacity-20" />
                      ))}
                    </div>
                  </motion.div>
                ))}
            </div>
          ))}

          {/* Playhead */}
          <div 
            className="absolute top-0 bottom-0 w-px bg-red-500 z-30 pointer-events-none"
            style={{ left: currentTime * pixelsPerSecond }}
          >
            <div className="absolute -top-1 -left-1.5 w-3 h-3 bg-red-500 rotate-45" />
          </div>
        </div>
      </ScrollArea>
    </div>
  );
};
