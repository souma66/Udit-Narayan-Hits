export interface Track {
  id: string;
  title: string;
  movie: string;
  year: number;
  coSingers: string[];
  actorsFeatured: string;
  composer: string;
  lyricist: string;
  youtubeId: string;
  startSeconds?: number;
  durationSeconds: number;
  iconicLine: string;
  lyricsSnippet: string;
  memoryNote: string;
  cassetteSide: 'Side A' | 'Side B';
  cassetteIndex: number;
  genre: string;
  awardInfo?: string;
}

export interface Quote {
  id: string;
  lyrics: string;
  song: string;
  movie: string;
  year: number;
  vibe: string;
}

export interface RadioMemory {
  id: string;
  author: string;
  city: string;
  year: string;
  message: string;
  tag: string;
}
