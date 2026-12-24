export type LayerKind = 'interface' | 'logic' | 'data' | 'infrastructure';

export interface StackScreen {
  src: string;
  accent: string;
}

/** Where the device is and how far it has come apart. Every value is blended, so any mix is valid. */
export interface StackPose {
  /** 0 is one solid device, 1 is every layer floating on its own. */
  open: number;
  /** 0 is upright and facing the visitor, 1 is lying in the taken-apart view. */
  recline: number;
  turn: number;
  x: number;
  y: number;
  scale: number;
  /** The layer in the light: 0 is the screen. Minus one lights them all. */
  focus: number;
  screen: number;
  /** 1 shows the glass world around the device from outside. 0 is inside it, with the glass gone. */
  orb: number;
}

export interface LabelPosition {
  x: number;
  y: number;
}
