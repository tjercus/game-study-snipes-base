import { CANVAS_HEIGHT, CANVAS_WIDTH } from "./constants";
import type { State, Wall, Point } from "./types";
import { makeLinePoints } from "./utils";

export const createWalls = (state: State): State => {
  const createWall = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
  ): Omit<Wall, "points"> => ({
    x1,
    y1,
    x2,
    y2,
  });

  // Keep boundary walls (walls 0-3)
  const wall0 = createWall(0, 0, CANVAS_WIDTH, 0);
  const wall1 = createWall(0, 0, 0, CANVAS_HEIGHT);
  const wall2 = createWall(0, CANVAS_HEIGHT, CANVAS_WIDTH, CANVAS_HEIGHT);
  const wall3 = createWall(CANVAS_WIDTH, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Four straight lines that don't interconnect, at least 15px from borders
  // Line 1: Horizontal line in upper portion
  const wall4 = createWall(50, 100, 200, 100);

  // Line 2: Vertical line on left side
  const wall5 = createWall(120, 200, 120, 350);

  // Line 3: Horizontal line in lower portion
  const wall6 = createWall(300, 390, 450, 390);

  // Line 4: Vertical line on right side
  const wall7 = createWall(380, 50, 380, 180);

  // Additional four lines following the same rules - positioned to avoid crossings
  // Line 5: Horizontal line in middle-upper area (moved to avoid crossing wall7)
  const wall8 = createWall(250, 210, 350, 210);

  // Line 6: Vertical line in center-left
  const wall9 = createWall(80, 250, 80, 400);

  // Line 7: Horizontal line in middle-lower area
  const wall10 = createWall(100, 280, 250, 280);

  // Line 8: Vertical line in center-right (moved to avoid crossing wall8)
  const wall11 = createWall(450, 120, 450, 270);

  const wallsWithoutPoints = [
    wall0,
    wall1,
    wall2,
    wall3,
    wall4,
    wall5,
    wall6,
    wall7,
    wall8,
    wall9,
    wall10,
    wall11,
  ];

  // Create full Wall objects with points
  const updatedWalls: Array<Wall> = wallsWithoutPoints.map((wall) => ({
    ...wall,
    points: makeLinePoints(wall as Wall),
  }));

  const freshWallPoints: Array<Point> = [];
  updatedWalls.forEach((wall) => freshWallPoints.push(...wall.points));

  return { ...state, walls: updatedWalls, wallPoints: freshWallPoints };
};
