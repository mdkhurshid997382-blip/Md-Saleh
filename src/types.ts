export interface MediaItem {
  id: string;
  name: string;
  type: 'video' | 'audio' | 'image';
  duration: number; // in seconds
  thumbnail?: string;
  url: string;
}

export interface Effect {
  id: string;
  name: string;
  type: 'transition' | 'color';
}

export interface Clip {
  id: string;
  mediaId: string;
  startTime: number; // start time in the media file
  endTime: number; // end time in the media file
  timelineStart: number; // start time on the timeline
  trackId: number;
  effects?: Effect[];
}

export interface Track {
  id: number;
  name: string;
  type: 'video' | 'audio';
}
