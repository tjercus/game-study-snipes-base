import React from "react";
import type { Snipe as SnipeType, Wall as WallType } from "./types";

import SnipeComponent from "./Snipe";
import WallComponent from "./Walls";
import { CANVAS_HEIGHT } from "./constants";
import { hasValue } from "./utils";

interface CanvasProps {
  snipes: Array<SnipeType>;
  walls: Array<WallType>;
}

const Conditional = ({
  condition,
  children,
}: {
  condition: boolean;
  children: React.ReactNode;
}) => (condition ? <>{children}</> : null);

const Canvas: React.FC<CanvasProps> = ({ snipes, walls }) => {
  const viewBox = `0 0 ${CANVAS_HEIGHT} ${CANVAS_HEIGHT}`;

  return (
    <svg data-testid="game-canvas" id="game-canvas" viewBox={viewBox}>
      {walls.map((wall) => (
        <Conditional
          key={`${wall.x1}-${wall.y1}-${wall.x2}-${wall.y2}`}
          condition={hasValue(wall)}
        >
          <WallComponent wall={wall} />
        </Conditional>
      ))}

      {snipes.map((snipe) => (
        <Conditional key={snipe.id} condition={hasValue(snipe)}>
          <SnipeComponent snipe={snipe} />
        </Conditional>
      ))}
    </svg>
  );
};

export default Canvas;
