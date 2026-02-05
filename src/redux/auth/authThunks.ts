// features/auth/authThunks.ts
import { createAsyncThunk } from "@reduxjs/toolkit";
import { loginService} from "./authService";
import type {LoginPayload } from "./authService";

export const loginThunk = createAsyncThunk(
  "auth/login",
  async (payload: LoginPayload, { rejectWithValue }) => {
    try {

      
      return await loginService(payload);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);
