import { configureStore } from "@reduxjs/toolkit";
import authSlice from "../auth/authSlices";

export const store = configureStore({
  reducer: {
    auth: authSlice,
  },
});

// Tipos inferidos (Redux Toolkit recomendado)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;