import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiService from "../../services/apiService.js";
const storedToken = localStorage.getItem("token");
// username: mor_2314
// password: 83r5^_
const initialState = {
  token: storedToken,
  isAuthenticated: storedToken ? true : false,
  status: "idle",
};
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials) => {
    const res = await apiService.post("/auth/login", credentials);
    return res.data;
  },
);
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.isAuthenticated = false;
      state.token = null;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loginUser.pending, (state) => {
      state.status = "loading";
    });
    builder.addCase(loginUser.fulfilled, (state, { payload }) => {
      state.status = "succeeded";
      state.token = payload.token;
      state.isAuthenticated = true;
      localStorage.setItem("token", payload.token);
    });
    builder.addCase(loginUser.rejected, (state) => {
      state.status = "failed";
    });
  },
});
export const { logout } = authSlice.actions;
export default authSlice.reducer;
