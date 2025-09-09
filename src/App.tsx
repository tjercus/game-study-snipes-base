import { useState, useEffect, Fragment } from "react";
import Canvas from "./Canvas";
import "./App.css";
import { makeNextState } from "./reducer";
import { hasValue } from "./utils";
import {
  CANVAS_WIDTH,
  Directions,
  INTERVAL_BETWEEN_MOVES_MS,
  MOVE_SNIPES_CMD,
  CREATE_WALLS_CMD,
} from "./constants";
import { v4 as uuidv4 } from "uuid";
import type { State } from "./types";

/**
 * Default state for the game
 */
const defaultState: State = {
  nrOfMoves: 0,
  snipes: [
    {
      dir: Directions.SOUTH,
      id: uuidv4(),
      x: 110,
      y: 110,
    },
    {
      dir: Directions.NORTH,
      id: uuidv4(),
      x: 220,
      y: 220,
    },
    {
      dir: Directions.EAST,
      id: uuidv4(),
      x: CANVAS_WIDTH - 120,
      y: CANVAS_WIDTH - 120,
    },
    {
      dir: Directions.WEST,
      id: uuidv4(),
      x: CANVAS_WIDTH - 220,
      y: CANVAS_WIDTH - 220,
    },
  ],
  walls: [], // for svg painting
  wallPoints: [], // for collision detection
};

const App = () => {
  const [state, setState] = useState<State>(defaultState);

  useEffect(() => {
    setState((prevState) =>
      makeNextState(prevState, { type: CREATE_WALLS_CMD, payload: {} }),
    );

    const interval = setInterval(() => {
      setState((prevState) =>
        makeNextState(prevState, {
          type: MOVE_SNIPES_CMD,
          payload: {},
        }),
      );
    }, INTERVAL_BETWEEN_MOVES_MS);

    return () => clearInterval(interval);
  }, []);

  return (
    <Fragment>
      <Canvas walls={state.walls} snipes={state.snipes} />
      <article id={"control-panel"}>
        {state.snipes.map((snipe) => {
          return hasValue(snipe) ? (
            <div key={snipe.id}>
              snipe: {snipe.x}, {snipe.y}, {snipe.dir}
            </div>
          ) : null;
        })}
      </article>
    </Fragment>
  );
};

export default App;
