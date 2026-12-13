import { configureStore } from "@reduxjs/toolkit";
import goalsReducer from "./goalsSlice";

// Configure central Redux store for StudyOS
export const store = configureStore({
  reducer: {
    goals: goalsReducer,
  },
});

export default store;
