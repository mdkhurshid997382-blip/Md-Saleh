import { useState, useEffect, useCallback, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { Preview } from './components/Preview';
import { Timeline } from './components/Timeline';
import { Toolbar } from './components/Toolbar';
import { Inspector } from './components/Inspector';
import { MediaItem, Clip, Track, Effect } from './types';
import { Button } from './components/ui/button';
import { Share2, Download, Play, Settings, HelpCircle, User } from 'lucide-react';

const MOCK_MEDIA: MediaItem[] = [
  { id: '1', name: 'Cinematic Sunset.mp4', type: 'video', duration: 15, url: '#' },
  { id: '2', name: 'Urban Drone Shot.mp4', type: 'video', duration: 24, url: '#' },
  { id: '3', name: 'Background Music.mp3', type: 'audio', duration: 120, url: '#' },
  { id: '4', name: 'Interview Audio.wav', type: 'audio', duration: 45, url: '#' },
  { id: '5', name: 'Logo Overlay.png', type: 'image', duration: 5, url: '#' },
  { id: '6', name: 'Mountain Peak.mp4', type: 'video', duration: 12, url: '#' },
];

const MOCK_TRACKS: Track[] = [
  { id: 1, name: 'Video 2', type: 'video' },
  { id: 2, name: 'Video 1', type: 'video' },
  { id: 3, name: 'Audio 1', type: 'audio' },
  { id: 4, name: 'Audio 2', type: 'audio' },
];

const INITIAL_CLIPS: Clip[] = [
  { id: 'c1', mediaId: '1', startTime: 0, endTime: 8, timelineStart: 2, trackId: 2, effects: [] },
  { id: 'c2', mediaId: '2', startTime: 5, endTime: 15, timelineStart: 10, trackId: 2, effects: [] },
  { id: 'c3', mediaId: '6', startTime: 0, endTime: 10, timelineStart: 25, trackId: 2, effects: [] },
  { id: 'c4', mediaId: '3', startTime: 0, endTime: 40, timelineStart: 0, trackId: 3, effects: [] },
  { id: 'c5', mediaId: '5', startTime: 0, endTime: 5, timelineStart: 5, trackId: 1, effects: [] },
];

export default function App() {
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [clips, setClips] = useState<Clip[]>(INITIAL_CLIPS);
  const duration = 60; // 1 minute timeline
  
  const requestRef = useRef<number>(null);
  const previousTimeRef = useRef<number>(null);

  const animate = useCallback((time: number) => {
    if (previousTimeRef.current !== undefined) {
      const deltaTime = (time - previousTimeRef.current) / 1000;
      setCurrentTime((prev) => {
        const next = prev + deltaTime;
        if (next >= duration) {
          setIsPlaying(false);
          return duration;
        }
        return next;
      });
    }
    previousTimeRef.current = time;
    requestRef.current = requestAnimationFrame(animate);
  }, [duration]);

  useEffect(() => {
    if (isPlaying) {
      requestRef.current = requestAnimationFrame(animate);
    } else {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      previousTimeRef.current = undefined;
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isPlaying, animate]);

  // Force dark mode
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const handleAddClip = (mediaId: string, trackId: number, timelineStart: number) => {
    const media = MOCK_MEDIA.find(m => m.id === mediaId);
    if (!media) return;

    const newClip: Clip = {
      id: `c${Date.now()}`,
      mediaId,
      startTime: 0,
      endTime: Math.min(media.duration, 10), // Default 10s or media duration
      timelineStart,
      trackId,
      effects: []
    };

    setClips(prev => [...prev, newClip]);
  };

  const handleApplyEffect = (clipId: string, effect: Effect) => {
    setClips(prev => prev.map(clip => {
      if (clip.id === clipId) {
        const effects = clip.effects || [];
        // Avoid duplicate effects of same name for demo
        if (effects.some(e => e.id === effect.id)) return clip;
        return { ...clip, effects: [...effects, effect] };
      }
      return clip;
    }));
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-[#0a0a0a] text-white overflow-hidden font-sans">
      {/* Header */}
      <header className="h-14 border-b border-white/5 flex items-center justify-between px-4 bg-[#151619] z-50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.4)]">
              <Play className="w-4 h-4 fill-white text-white" />
            </div>
            <h1 className="text-lg font-bold tracking-tight">Gearnet</h1>
          </div>
          <div className="h-4 w-px bg-white/10 mx-2" />
          <div className="flex items-center gap-1 text-xs text-white/40">
            <span className="hover:text-white cursor-pointer transition-colors">File</span>
            <span className="mx-1">/</span>
            <span className="hover:text-white cursor-pointer transition-colors">Edit</span>
            <span className="mx-1">/</span>
            <span className="hover:text-white cursor-pointer transition-colors">View</span>
            <span className="mx-1">/</span>
            <span className="hover:text-white cursor-pointer transition-colors">Project</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 mr-4">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-white/40 hover:text-white">
              <HelpCircle className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-white/40 hover:text-white">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
          <Button variant="outline" className="h-9 bg-white/5 border-white/10 hover:bg-white/10 gap-2 text-xs">
            <Share2 className="w-3.5 h-3.5" />
            Share
          </Button>
          <Button className="h-9 bg-blue-600 hover:bg-blue-700 gap-2 text-xs shadow-[0_0_15px_rgba(37,99,235,0.3)]">
            <Download className="w-3.5 h-3.5" />
            Export
          </Button>
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 ml-2 border border-white/20 flex items-center justify-center cursor-pointer">
            <User className="w-4 h-4 text-white" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        <Sidebar media={MOCK_MEDIA} />
        
        <div className="flex-1 flex flex-col min-w-0">
          <Toolbar />
          <div className="flex-1 overflow-hidden">
            <Preview 
              currentTime={currentTime}
              duration={duration}
              isPlaying={isPlaying}
              onTogglePlay={() => setIsPlaying(!isPlaying)}
              onSeek={setCurrentTime}
            />
          </div>
        </div>

        <Inspector />
      </div>

      {/* Timeline Area */}
      <div className="h-[35%] min-h-[200px]">
        <Timeline 
          currentTime={currentTime}
          duration={duration}
          tracks={MOCK_TRACKS}
          clips={clips}
          onTimeChange={setCurrentTime}
          onAddClip={handleAddClip}
          onApplyEffect={handleApplyEffect}
          zoom={zoom}
        />
      </div>

      {/* Footer / Status Bar */}
      <footer className="h-6 bg-[#0a0a0a] border-t border-white/5 flex items-center justify-between px-4 text-[9px] uppercase tracking-widest text-white/30 font-bold">
        <div className="flex items-center gap-4">
          <span>Project: Summer_Vlog_2024</span>
          <span>Storage: 1.2 GB / 10 GB</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span>Zoom</span>
            <input 
              type="range" 
              min="0.5" 
              max="3" 
              step="0.1" 
              value={zoom} 
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              className="w-20 h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-blue-500"
            />
          </div>
          <span>Engine: Metal v2.4</span>
          <span className="text-green-500/60">● Connected</span>
        </div>
      </footer>
    </div>
  );
}
