import React from "react";
import type { Snipe as SnipeType } from "./types";
import { SNIPE_SIZE } from "./constants";

interface SnipeProps {
  snipe: SnipeType;
}

const Snipe: React.FC<SnipeProps> = ({ snipe }) => {
  const strokeColor = "red"; // Simplified since movementStyle is removed

  return (
    <rect
      data-testid={`snipe-enemy-${snipe.id}`}
      x={snipe.x - SNIPE_SIZE / 2}
      y={snipe.y - SNIPE_SIZE / 2}
      width={SNIPE_SIZE}
      height={SNIPE_SIZE}
      stroke={strokeColor}
      fill="green"
      strokeWidth={SNIPE_SIZE}
    />
  );
};

export default Snipe;
