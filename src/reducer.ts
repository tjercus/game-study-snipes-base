import type { State, Action } from "./types";
import {
  MOVE_SNIPES_CMD,
  CREATE_WALLS_CMD,
  CHANGE_SETTING_CMD,
  SNIPE_SPEED,
} from "./constants";
import { createWalls } from "./walls";
import { moveSnipe } from "./utils";
import { match } from "ts-pattern";

export const makeNextState = (state: State, action: Action): State => 
  match(action.type)
    .with(CREATE_WALLS_CMD, () => createWalls(state))
    .with(MOVE_SNIPES_CMD, () => ({
        ...state,
        nrOfMoves: state.nrOfMoves + 1,
        snipes: state.snipes.map((snipe) =>
          moveSnipe(snipe, state.wallPoints, state.snipes, SNIPE_SPEED),
        ),
      }))
    .with(CHANGE_SETTING_CMD, () => ({ ...state }))
    .otherwise(() => state)

