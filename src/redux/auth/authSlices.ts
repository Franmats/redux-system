// features/auth/authSlice.ts
import { createSlice } from "@reduxjs/toolkit";
import { loginThunk } from "./authThunks";

const getInitialAuthState = (): AuthState => {
  const token = localStorage.getItem("token");

  return {
    user: null,
    token,
    status: token ? "success" : "idle",
    error: null,
  };
};
const initialState: AuthState = getInitialAuthState();
type status = "idle" | "loading" | "success" | "error";
type AuthState = {
  user: any | null;
  token: string | null;
  status: status;
  error: string | null;
};



const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loginThunk.pending, state => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.status = "success";
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload as string;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.status = "success";
        state.user = action.payload.user;
        state.token = action.payload.token;

        localStorage.setItem("token", action.payload.token);
      });
      
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
