import React from 'react';
import { 
  FolderOpen, 
  Film, 
  Music, 
  Image as ImageIcon, 
  Plus, 
  Search,
  Layers,
  Wand2,
  Type
} from 'lucide-react';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { MediaItem } from '../types';

interface SidebarProps {
  media: MediaItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({ media }) => {
  const handleDragStart = (e: React.DragEvent, type: 'media' | 'effect', id: string, extra?: any) => {
    e.dataTransfer.setData('type', type);
    e.dataTransfer.setData('id', id);
    if (extra) {
      e.dataTransfer.setData('extra', JSON.stringify(extra));
    }
  };

  return (
    <div className="w-80 h-full bg-[#1a1b1e] border-r border-white/5 flex flex-col">
      <Tabs defaultValue="media" className="flex-1 flex flex-col">
        <div className="px-4 pt-4 pb-2">
          <TabsList className="w-full bg-black/20 border border-white/5">
            <TabsTrigger value="media" className="flex-1 text-[10px] uppercase tracking-wider">Media</TabsTrigger>
            <TabsTrigger value="effects" className="flex-1 text-[10px] uppercase tracking-wider">Effects</TabsTrigger>
            <TabsTrigger value="text" className="flex-1 text-[10px] uppercase tracking-wider">Text</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="media" className="flex-1 flex flex-col m-0">
          <div className="px-4 py-2 flex items-center justify-between border-b border-white/5">
            <div className="flex items-center gap-2 text-white/40">
              <FolderOpen className="w-4 h-4" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Project Assets</span>
            </div>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-white/60 hover:text-white">
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          <div className="px-4 py-2">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-white/20" />
              <input 
                type="text" 
                placeholder="Search assets..." 
                className="w-full bg-black/20 border border-white/5 rounded-md py-1.5 pl-7 pr-3 text-[11px] text-white/60 focus:outline-none focus:border-white/20"
              />
            </div>
          </div>

          <ScrollArea className="flex-1 px-4">
            <div className="grid grid-cols-2 gap-3 py-4">
              {media.map((item) => (
                <div 
                  key={item.id} 
                  draggable
                  onDragStart={(e) => handleDragStart(e, 'media', item.id)}
                  className="group relative aspect-video bg-black/40 rounded-md border border-white/5 overflow-hidden cursor-grab active:cursor-grabbing hover:border-blue-500/50 transition-colors"
                >
                  <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-100 transition-opacity">
                    {item.type === 'video' && <Film className="w-6 h-6 text-blue-400" />}
                    {item.type === 'audio' && <Music className="w-6 h-6 text-green-400" />}
                    {item.type === 'image' && <ImageIcon className="w-6 h-6 text-purple-400" />}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-1.5 bg-black/60 backdrop-blur-md">
                    <p className="text-[9px] text-white/80 truncate font-medium">{item.name}</p>
                    <p className="text-[8px] text-white/40">{item.duration}s</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="effects" className="flex-1 m-0">
          <div className="p-4 space-y-4">
            <div className="space-y-2">
              <h3 className="text-[10px] uppercase font-bold tracking-widest text-white/40">Transitions</h3>
              <div className="grid grid-cols-2 gap-2">
                {['Cross Dissolve', 'Fade to Black', 'Slide Left', 'Zoom In'].map((eff) => (
                  <Button 
                    key={eff} 
                    variant="outline" 
                    draggable
                    onDragStart={(e) => handleDragStart(e, 'effect', eff, { type: 'transition' })}
                    className="h-16 bg-black/20 border-white/5 text-[10px] flex flex-col gap-1 hover:bg-white/5 cursor-grab active:cursor-grabbing"
                  >
                    <Layers className="w-4 h-4 opacity-40" />
                    {eff}
                  </Button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-[10px] uppercase font-bold tracking-widest text-white/40">Color Presets</h3>
              <div className="grid grid-cols-2 gap-2">
                {['Cinematic', 'Vintage', 'Noir', 'Vibrant'].map((eff) => (
                  <Button 
                    key={eff} 
                    variant="outline" 
                    draggable
                    onDragStart={(e) => handleDragStart(e, 'effect', eff, { type: 'color' })}
                    className="h-16 bg-black/20 border-white/5 text-[10px] flex flex-col gap-1 hover:bg-white/5 cursor-grab active:cursor-grabbing"
                  >
                    <Wand2 className="w-4 h-4 opacity-40" />
                    {eff}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="text" className="flex-1 m-0">
          <div className="p-4 space-y-4">
            <h3 className="text-[10px] uppercase font-bold tracking-widest text-white/40">Text Templates</h3>
            <div className="space-y-2">
              {['Main Title', 'Lower Third', 'Subtitle', 'End Credits'].map((t) => (
                <Button key={t} variant="outline" className="w-full justify-start gap-3 bg-black/20 border-white/5 text-[11px] hover:bg-white/5">
                  <Type className="w-4 h-4 opacity-40" />
                  {t}
                </Button>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
