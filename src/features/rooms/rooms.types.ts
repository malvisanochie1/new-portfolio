export interface RoomProject {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  kind: string;
  status: string;
  accent: string;
  liveUrl?: string;
  /** The problem told on the two side walls. */
  challenge: {
    title: string;
    problem: string;
    cause: string;
    fix: string;
    before?: string;
    after?: string;
  };
  otherChallenges: string[];
}

/** A door on a wall. `room` is the project it leads to, or -1 for the lobby. */
export interface Door {
  wall: number;
  /** Distance from the middle of the wall, as a share of half its width. */
  offset: number;
  room: number;
}
