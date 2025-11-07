import { createSlice } from "@reduxjs/toolkit";

const persistedState = !!localStorage.getItem("userToken");

const authSlice = createSlice({
  name: "authState",
  initialState: persistedState,
  reducers: {
    login: () => {
      localStorage.setItem("userToken", "fake_token_123456");
      return true;
    },
    logout: () => {
      localStorage.removeItem("userToken");
      return false;
    },
  },
});

export const { login, logout } = authSlice.actions;
export const authReducer = authSlice.reducer;
