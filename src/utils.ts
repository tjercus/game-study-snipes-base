import { v4 as uuidv4 } from "uuid";
import { clamp, range, any } from "ramda";
import { match } from "ts-pattern";
import { Maybe } from "purify-ts";

import type { Point, Movable, Wall, Snipe, Direction } from "./types";
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  Directions,
  DirectionsArray,
  WALL_SIZE,
  SNIPE_SIZE,
  SNIPE_SPEED,
} from "./constants";

/**
 * Check if coordinates are within canvas boundaries
 */
export const isWithinBounds = (x: number, y: number): boolean =>
  x >= 0 && x <= CANVAS_WIDTH && y >= 0 && y <= CANVAS_HEIGHT;

/**
 * Check if a snipe would be within safe boundaries after movement
 */
export const wouldCenterBeWithinSafeBounds = (
  snipe: Snipe,
  direction: Direction,
  speed: number,
): boolean => {
  return createNextPoint(snipe, direction, speed)
    .map((nextPoint) => {
      // For boundary checking, use the snipe's bounding box, not just center
      const snipeLeft = nextPoint.x - SNIPE_SIZE;
      const snipeRight = nextPoint.x + SNIPE_SIZE;
      const snipeTop = nextPoint.y - SNIPE_SIZE;
      const snipeBottom = nextPoint.y + SNIPE_SIZE;

      // Check if ANY part of the snipe would go outside canvas boundaries
      // Add small buffer to prevent edge cases
      const buffer = 1;
      const safeFromLeft = snipeLeft >= buffer;
      const safeFromTop = snipeTop >= buffer;
      const safeFromRight = snipeRight <= CANVAS_WIDTH - buffer;
      const safeFromBottom = snipeBottom <= CANVAS_HEIGHT - buffer;

      return safeFromLeft && safeFromTop && safeFromRight && safeFromBottom;
    })
    .orDefault(false);
};

/**
 * Check if a snipe would collide with walls after movement
 */
export const wouldCollideWithWalls = (
  snipe: Snipe,
  direction: Direction,
  speed: number,
  wallPoints: Array<Point>,
): boolean =>
  createNextPoint(snipe, direction, speed)
    .map((nextPoint) => {
      // Convert snipe position to Movable for collision detection
      const snipeAsMovable: Movable = {
        ...nextPoint,
        dir: snipe.dir,
        id: snipe.id,
      };

      // Convert wall points to Movables for collision detection
      const wallMovables = makeMovables(wallPoints);

      // Use existing collision detection function
      return isCollisions(wallMovables, snipeAsMovable, SNIPE_SIZE, WALL_SIZE);
    })
    .orDefault(true);

/**
 * Check if a snipe would collide with other snipes after movement
 */
export const wouldCollideWithOtherSnipes = (
  snipe: Snipe,
  direction: Direction,
  speed: number,
  otherSnipes: Array<Snipe>,
): boolean =>
  createNextPoint(snipe, direction, speed)
    .map((nextPoint) => {
      // Convert snipe position to Movable for collision detection
      const snipeAsMovable: Movable = {
        ...nextPoint,
        dir: snipe.dir,
        id: snipe.id,
      };

      // Filter out the current snipe and convert to Movables
      const otherSnipeMovables = otherSnipes
        .filter((otherSnipe) => otherSnipe.id !== snipe.id)
        .map((otherSnipe) => ({
          ...otherSnipe,
          dir: otherSnipe.dir,
          id: otherSnipe.id,
        }));

      // Use existing collision detection function with SNIPE_SIZE for both objects
      return any((otherSnipeMovable: Movable) =>
        isCollision(snipeAsMovable, otherSnipeMovable, SNIPE_SIZE, SNIPE_SIZE),
      )(otherSnipeMovables);
    })
    .orDefault(true);

/**
 * Do two rectangular objects collide? Accounts for both objects' sizes
 */
export const isCollision = (
  rect1: Movable,
  rect2: Movable,
  rect1Size: number,
  rect2Size: number,
): boolean => {
  const half1 = rect1Size / 2;
  const half2 = rect2Size / 2;

  const predY1 = rect1.y + half1 <= rect2.y - half2; // above
  const predY2 = rect1.y - half1 >= rect2.y + half2; // below
  const predX1 = rect1.x + half1 <= rect2.x - half2; // left
  const predX2 = rect1.x - half1 >= rect2.x + half2; // right

  return !(predY1 || predY2 || predX1 || predX2);
};

/**
 * Do multiple Movables collide with another Movable?
 * NOTE that we assume that the 'subjects' are all of the same size
 */
export const isCollisions = (
  subjects: Array<Movable>,
  subj: Movable,
  subjSize: number,
  subjectsSize: number,
): boolean =>
  any((subject: Movable) => isCollision(subj, subject, subjSize, subjectsSize))(
    subjects,
  );

/**
 * Calculate distance between two points
 */
export const distance = (rect1: Point, rect2: Point): number => {
  const xDiff = rect1.x - rect2.x;
  const yDiff = rect1.y - rect2.y;
  return Math.round(Math.sqrt(xDiff * xDiff + yDiff * yDiff));
};

/**
 * Move a snipe by one step in its current direction using improved collision detection
 */
export const moveSnipe = (
  snipe: Snipe,
  wallPoints: Array<Point>,
  allSnipes: Array<Snipe>,
  speed = SNIPE_SPEED,
): Snipe => {
  const wouldHitBoundary = !wouldCenterBeWithinSafeBounds(
    snipe,
    snipe.dir,
    speed,
  );
  const wouldHitWall = wouldCollideWithWalls(
    snipe,
    snipe.dir,
    speed,
    wallPoints,
  );
  const wouldHitOtherSnipe = wouldCollideWithOtherSnipes(
    snipe,
    snipe.dir,
    speed,
    allSnipes,
  );

  return wouldHitBoundary || wouldHitWall || wouldHitOtherSnipe
    ? { ...snipe, dir: createRandomDir() }
    : createNextPoint(snipe, snipe.dir, speed)
        .map((nextPoint) => ({ ...snipe, x: nextPoint.x, y: nextPoint.y }))
        .orDefault(snipe);
};

/**
 * Calculate the points which amount to a horizontal wall/line
 */
const makeHorizontalLinePoints = (
  startPoint: Point,
  endPoint: Point,
): Array<Point> =>
  range(startPoint.x, endPoint.x + 1).map((x) => ({ x, y: startPoint.y }));

/**
 * Calculate the points which amount to a vertical wall/line
 */
const makeVerticalLinePoints = (
  startPoint: Point,
  endPoint: Point,
): Array<Point> =>
  range(startPoint.y, endPoint.y + 1).map((y) => ({ x: startPoint.x, y }));

/**
 * Calculate the points which amount to a horizontal or vertical wall/line
 */
export const makeLinePoints = (wall: Wall): Array<Point> => {
  const { x1, y1, x2, y2 } = wall;
  const horizontalPoints =
    y1 === y2
      ? makeHorizontalLinePoints({ x: x1, y: y1 }, { x: x2, y: y2 })
      : [];
  const verticalPoints =
    x1 === x2 ? makeVerticalLinePoints({ x: x1, y: y1 }, { x: x2, y: y2 }) : [];
  return [...horizontalPoints, ...verticalPoints];
};

/**
 * Create a U Shape with open end up for now
 */
export const makeUShape = (point: Point, size: number): Array<Point> =>
  makeVerticalLinePoints(point, { x: point.x, y: point.y + size });

/**
 * Type guard to check if a value is not null or undefined
 */
export const hasValue = <T>(value: T | null | undefined): value is T =>
  value !== null && value !== undefined;

/**
 * Convert wall points to movables for collision detection
 */
export const makeMovables = (points: Array<Point>): Array<Movable> =>
  points.map((point) => ({
    ...point,
    dir: Directions.NORTH,
    id: `wall-${point.x}-${point.y}`,
  }));

/**
 * Make a Point from a Movable
 */
export const makePoint = (movable: Movable): Point => ({
  x: movable.x,
  y: movable.y,
});

/**
 * If a point is beyond a border, set it to having coordinates on the border
 */
const normalizePoint = (point: Point): Point => {
  const normalizedX = clamp(0, CANVAS_WIDTH)(point.x);
  const normalizedY = clamp(0, CANVAS_HEIGHT)(point.y);
  return { x: normalizedX, y: normalizedY };
};

/**
 * Is a Point at or beyond a north-south wall? If not then it is not a wall-point or an east-west wall
 */
const isNorthSouthWall = (point = { x: 0, y: 0 }) => {
  const normalizedPoint = normalizePoint(point);
  return normalizedPoint.x === 0 || normalizedPoint.x === CANVAS_WIDTH;
};

/**
 * Generate a random direction from the available directions
 */
export const createRandomDir = (): Direction => {
  const randomNr = Math.floor(Math.random() * DirectionsArray.length);
  return DirectionsArray[randomNr];
};

/**
 * What is the opposite dir of a dir considering type of wall?
 */
export const createOppositeDir = (dir: Direction, point: Point): Direction => {
  return match([dir, isNorthSouthWall(point)])
    .with([Directions.NORTH, true], () => Directions.SOUTH)
    .with([Directions.NORTH, false], () => Directions.SOUTH)
    .with([Directions.NORTH_EAST, true], () => Directions.NORTH_WEST)
    .with([Directions.NORTH_EAST, false], () => Directions.SOUTH_EAST)
    .with([Directions.EAST, true], () => Directions.WEST)
    .with([Directions.EAST, false], () => Directions.WEST)
    .with([Directions.SOUTH_EAST, true], () => Directions.SOUTH_WEST)
    .with([Directions.SOUTH_EAST, false], () => Directions.NORTH_EAST)
    .with([Directions.SOUTH, true], () => Directions.NORTH)
    .with([Directions.SOUTH, false], () => Directions.NORTH)
    .with([Directions.SOUTH_WEST, true], () => Directions.SOUTH_EAST)
    .with([Directions.SOUTH_WEST, false], () => Directions.NORTH_WEST)
    .with([Directions.WEST, true], () => Directions.EAST)
    .with([Directions.WEST, false], () => Directions.EAST)
    .with([Directions.NORTH_WEST, true], () => Directions.NORTH_EAST)
    .with([Directions.NORTH_WEST, false], () => Directions.SOUTH_WEST)
    .otherwise(() => dir);
};

/**
 * Starting with prevPoint, create a new point nrOfPixels in dir
 */
export const createNextPoint = (
  prevPoint: Point,
  dir: Direction,
  nrOfPixels: number,
): Maybe<Point> =>
  Maybe.fromNullable(prevPoint).map((point) => ({
    ...point,
    ...match(dir)
      .with(Directions.NORTH, () => ({ y: point.y - nrOfPixels }))
      .with(Directions.NORTH_EAST, () => ({
        x: point.x + nrOfPixels,
        y: point.y - nrOfPixels,
      }))
      .with(Directions.EAST, () => ({ x: point.x + nrOfPixels }))
      .with(Directions.SOUTH_EAST, () => ({
        x: point.x + nrOfPixels,
        y: point.y + nrOfPixels,
      }))
      .with(Directions.SOUTH, () => ({ y: point.y + nrOfPixels }))
      .with(Directions.SOUTH_WEST, () => ({
        x: point.x - nrOfPixels,
        y: point.y + nrOfPixels,
      }))
      .with(Directions.WEST, () => ({ x: point.x - nrOfPixels }))
      .with(Directions.NORTH_WEST, () => ({
        x: point.x - nrOfPixels,
        y: point.y - nrOfPixels,
      }))
      .otherwise(() => ({})),
  }));

/**
 * Create a snipe at given coordinates
 */
export const makeSnipe = (x: number, y: number): Movable => ({
  x,
  y,
  dir: createRandomDir(),
  id: uuidv4(),
});
