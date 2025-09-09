export interface Point {
  /** cartesian coord, left-right axis */
  x: number;
  /** cartesian coord, up-down axis */
  y: number;
}

export type Direction =
  | "north"
  | "north_east"
  | "east"
  | "south_east"
  | "south"
  | "south_west"
  | "west"
  | "north_west";

// Represents a movable entity with position, direction and id
export interface Movable extends Point {
  /** direction */
  dir: Direction;
  id: string;
}

export interface Snipe extends Movable {}

export interface Action {
  type: string;
  payload: Record<string, unknown>;
}

export interface State {
  nrOfMoves: number;
  snipes: Array<Snipe>;
  walls: Array<Wall>;
  wallPoints: Array<Point>;
}

export interface Wall {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  points: Array<Point>;
}
