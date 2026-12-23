export interface StationScreen {
  src: string;
  frame: 'phone' | 'desktop' | 'plain';
  width: number;
  height: number;
}

export interface Station {
  slug: string;
  name: string;
  summary: string;
  kind: string;
  status: string;
  accent: string;
  liveUrl?: string;
  screens: StationScreen[];
}
