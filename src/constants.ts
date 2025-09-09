export const CANVAS_WIDTH = 500;
export const CANVAS_HEIGHT = 500;
export const SNIPE_SIZE = 8;
export const SNIPE_SPEED = 7;
export const WALL_SIZE = 2;
export const INTERVAL_BETWEEN_MOVES_MS = 100;

export const Directions = {
  NORTH: "north",
  NORTH_EAST: "north_east",
  EAST: "east",
  SOUTH_EAST: "south_east",
  SOUTH: "south",
  SOUTH_WEST: "south_west",
  WEST: "west",
  NORTH_WEST: "north_west",
} as const;

export const DirectionsArray = Object.values(Directions);

export const MoveKeys = {
  UP: "up",
  DOWN: "down",
  LEFT: "left",
  RIGHT: "right",
} as const;

export const keyMap = {
  38: "up", // up arrow
  40: "down", // down arrow
  37: "left", // left arrow
  39: "right", // right arrow
} as const;

// Commands
export const MOVE_SNIPES_CMD = "MOVE_SNIPES_CMD";
export const CREATE_WALLS_CMD = "CREATE_WALLS_CMD";
export const CHANGE_SETTING_CMD = "CHANGE_SETTING_CMD";
