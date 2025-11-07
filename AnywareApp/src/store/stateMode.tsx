import { createSlice, } from "@reduxjs/toolkit";


type DarkModeState = boolean;
const persistedState: DarkModeState =
  localStorage.getItem("darkMode") === "true" ? true : false;

const stateMode = createSlice({
  name: "stateMode",
  initialState: persistedState,
  reducers: {
    setStateMode: (state) => {
      const newState: DarkModeState = !state;
      localStorage.setItem("darkMode", newState.toString());
      return newState;
    },
  },
});

export const { setStateMode } = stateMode.actions;
export const state = stateMode.reducer;
