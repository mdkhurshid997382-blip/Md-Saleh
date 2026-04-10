import React from 'react';
import { Settings, Sliders, Volume2, Layout, Zap } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { Slider } from './ui/slider';
import { Separator } from './ui/separator';

export const Inspector: React.FC = () => {
  return (
    <div className="w-72 h-full bg-[#1a1b1e] border-l border-white/5 flex flex-col">
      <div className="p-4 border-b border-white/5 flex items-center justify-between bg-black/10">
        <div className="flex items-center gap-2 text-white/60">
          <Settings className="w-4 h-4" />
          <span className="text-[10px] uppercase font-bold tracking-widest">Inspector</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
          <span className="text-[9px] text-white/40 font-mono">LIVE</span>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {/* Transform Section */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-white/40">
              <Layout className="w-3 h-3" />
              <h3 className="text-[10px] uppercase font-bold tracking-widest">Transform</h3>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] text-white/60">
                  <span>Scale</span>
                  <span className="font-mono">100%</span>
                </div>
                <Slider defaultValue={[100]} max={200} step={1} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] text-white/60">
                    <span>Position X</span>
                    <span className="font-mono">0</span>
                  </div>
                  <Slider defaultValue={[0]} min={-100} max={100} step={1} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] text-white/60">
                    <span>Position Y</span>
                    <span className="font-mono">0</span>
                  </div>
                  <Slider defaultValue={[0]} min={-100} max={100} step={1} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] text-white/60">
                  <span>Rotation</span>
                  <span className="font-mono">0°</span>
                </div>
                <Slider defaultValue={[0]} min={-180} max={180} step={1} />
              </div>
            </div>
          </section>

          <Separator className="bg-white/5" />

          {/* Color Correction */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-white/40">
              <Sliders className="w-3 h-3" />
              <h3 className="text-[10px] uppercase font-bold tracking-widest">Color</h3>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] text-white/60">
                  <span>Exposure</span>
                  <span className="font-mono">0.0</span>
                </div>
                <Slider defaultValue={[0]} min={-2} max={2} step={0.1} />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] text-white/60">
                  <span>Contrast</span>
                  <span className="font-mono">1.0</span>
                </div>
                <Slider defaultValue={[1]} min={0} max={2} step={0.1} />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] text-white/60">
                  <span>Saturation</span>
                  <span className="font-mono">1.0</span>
                </div>
                <Slider defaultValue={[1]} min={0} max={2} step={0.1} />
              </div>
            </div>
          </section>

          <Separator className="bg-white/5" />

          {/* Audio Section */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-white/40">
              <Volume2 className="w-3 h-3" />
              <h3 className="text-[10px] uppercase font-bold tracking-widest">Audio</h3>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] text-white/60">
                  <span>Volume</span>
                  <span className="font-mono">0.0 dB</span>
                </div>
                <Slider defaultValue={[0]} min={-60} max={6} step={1} />
              </div>
            </div>
          </section>

          <Separator className="bg-white/5" />

          {/* AI Tools */}
          <section className="p-3 bg-blue-500/5 border border-blue-500/10 rounded-lg space-y-3">
            <div className="flex items-center gap-2 text-blue-400">
              <Zap className="w-3 h-3" />
              <h3 className="text-[10px] uppercase font-bold tracking-widest">AI Tools</h3>
            </div>
            <div className="space-y-2">
              <button className="w-full py-2 px-3 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 rounded text-[10px] text-blue-200 transition-colors text-left">
                Smart Background Removal
              </button>
              <button className="w-full py-2 px-3 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 rounded text-[10px] text-blue-200 transition-colors text-left">
                Auto-Captioning
              </button>
              <button className="w-full py-2 px-3 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 rounded text-[10px] text-blue-200 transition-colors text-left">
                Scene Detection
              </button>
            </div>
          </section>
        </div>
      </ScrollArea>
    </div>
  );
};
