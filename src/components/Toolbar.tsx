import React from 'react';
import { 
  MousePointer2, 
  Scissors, 
  Hand, 
  Type, 
  Crop,
  Magnet,
  Grid3X3,
  Settings2
} from 'lucide-react';
import { Button } from './ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { Separator } from './ui/separator';

export const Toolbar: React.FC = () => {
  return (
    <TooltipProvider>
      <div className="h-12 bg-[#1a1b1e] border-b border-white/5 flex items-center px-4 gap-1">
        <div className="flex items-center gap-1 pr-4">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20">
                <MousePointer2 className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Selection Tool (V)</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-white/40 hover:text-white hover:bg-white/5">
                <Scissors className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Blade Tool (B)</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-white/40 hover:text-white hover:bg-white/5">
                <Hand className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Hand Tool (H)</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-white/40 hover:text-white hover:bg-white/5">
                <Type className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Text Tool (T)</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-white/40 hover:text-white hover:bg-white/5">
                <Crop className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Crop Tool (C)</TooltipContent>
          </Tooltip>
        </div>

        <Separator orientation="vertical" className="h-6 bg-white/10" />

        <div className="flex items-center gap-1 px-4">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-400 hover:bg-white/5">
                <Magnet className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Snapping (S)</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-white/40 hover:text-white hover:bg-white/5">
                <Grid3X3 className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Timeline Grid</TooltipContent>
          </Tooltip>
        </div>

        <div className="flex-1" />

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-black/20 border border-white/5 rounded-md px-3 py-1">
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Resolution</span>
            <span className="text-[10px] font-mono text-white/80">1920 x 1080</span>
          </div>
          <div className="flex items-center gap-2 bg-black/20 border border-white/5 rounded-md px-3 py-1">
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">FPS</span>
            <span className="text-[10px] font-mono text-white/80">24.00</span>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-white/40 hover:text-white hover:bg-white/5">
            <Settings2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </TooltipProvider>
  );
};
