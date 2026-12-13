import { createSlice } from "@reduxjs/toolkit";

// Initial goals list for StudyOS
const initialGoals = [
  { id: "g1", title: "Complete Java Polymorphism", done: false },
  { id: "g2", title: "Finish React practice", done: false },
  { id: "g3", title: "Complete 3 coding problems", done: false },
];

export const goalsSlice = createSlice({
  name: "goals",
  initialState: {
    items: initialGoals,
  },
  reducers: {
    // Add a new goal to the Redux store
    addGoal: (state, action) => {
      const newGoal = {
        id: crypto.randomUUID ? crypto.randomUUID() : "g_" + Date.now(),
        title: action.payload,
        done: false,
      };
      state.items.push(newGoal);
    },
    // Toggle goal completion status
    toggleGoal: (state, action) => {
      const goal = state.items.find((g) => g.id === action.payload);
      if (goal) {
        goal.done = !goal.done;
      }
    },
    // Remove a goal from the store
    deleteGoal: (state, action) => {
      state.items = state.items.filter((g) => g.id !== action.payload);
    },
  },
});

export const { addGoal, toggleGoal, deleteGoal } = goalsSlice.actions;
export default goalsSlice.reducer;
