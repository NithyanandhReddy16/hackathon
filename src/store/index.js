import { configureStore } from "@reduxjs/toolkit";
import groupsReducer from "./slices/groupsSlice";
import sprintsReducer from "./slices/sprintsSlice";
import marksReducer from "./slices/marksSlice";
import membersReducer from "./slices/membersSlice";
import leaderboardReducer from "./slices/leaderboardSlice";

export const store = configureStore({
  reducer: {
    groups: groupsReducer,
    sprints: sprintsReducer,
    marks: marksReducer,
    members: membersReducer,
    leaderboard: leaderboardReducer
  }
});
