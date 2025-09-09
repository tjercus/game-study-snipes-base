import React from "react";
import type { Wall as WallType } from "./types";
import { WALL_SIZE } from "./constants";

interface WallProps {
  wall: WallType;
}

const Wall: React.FC<WallProps> = ({ wall }) => {
  return (
    <line
      data-testid="wall-barrier"
      x1={wall.x1}
      y1={wall.y1}
      x2={wall.x2}
      y2={wall.y2}
      stroke="blue"
      strokeWidth={WALL_SIZE}
    />
  );
};

export default Wall;
