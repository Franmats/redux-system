import { createSlice } from "@reduxjs/toolkit";
import type {PayloadAction} from"@reduxjs/toolkit";

export type AuthUser = {
  id: string;
  email: string;
  name?: string;
};

type AuthState = {
  user: AuthUser | null;
  token: string | null; // si usás cookies, podrías no guardar token y dejarlo en null
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
};

const initialState: AuthState = {
  user: null,
  token: null,
  loading: false,
  error: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Cuando empieza un login
    authStart(state) {
      state.loading = true;
      state.error = null;
    },

    // Login OK
    authSuccess(
      state,
      action: PayloadAction<{ user: AuthUser; token?: string | null }>
    ) {
      state.loading = false;
      state.user = action.payload.user;
      state.token = action.payload.token ?? null;
      state.isAuthenticated = true;
      state.error = null;
    },

    // Login falló
    authFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
    },

    // Logout
    logout(state) {
      state.user = null;
      state.token = null;
      state.loading = false;
      state.error = null;
      state.isAuthenticated = false;
    },

    // Actualizar perfil
    updateUser(state, action: PayloadAction<Partial<AuthUser>>) {
      if (!state.user) return;
      state.user = { ...state.user, ...action.payload };
    },

    clearAuthError(state) {
      state.error = null;
    },
  },
});

export const {
  authStart,
  authSuccess,
  authFailure,
  logout,
  updateUser,
  clearAuthError,
} = authSlice.actions;

export default authSlice.reducer;
