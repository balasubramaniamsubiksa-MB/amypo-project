import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  login as loginApi,
  register as registerApi,
} from "../../services/authservice";

export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const response = await loginApi(username, password);

      console.log("LOGIN RESPONSE:", response);
      console.log("LOGIN RESPONSE DATA:", response.data);

      return response.data;
    } catch (err) {
      console.error("LOGIN ERROR:", err);

      return rejectWithValue(
        err.response?.data?.error ||
          err.response?.data?.message ||
          err.message ||
          "Login failed"
      );
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async (payload, { rejectWithValue }) => {
    try {
      console.log("REGISTER REQUEST:", payload);

      const response = await registerApi(payload);

      console.log("REGISTER RESPONSE:", response);
      console.log("REGISTER RESPONSE DATA:", response.data);

      return response.data;
    } catch (err) {
      console.error("REGISTRATION ERROR:", err);
      console.error("REGISTRATION RESPONSE:", err.response);
      console.error("REGISTRATION RESPONSE DATA:", err.response?.data);

      return rejectWithValue(
        typeof err.response?.data === "string"
          ? err.response.data
          : err.response?.data?.error ||
            err.response?.data?.message ||
            err.message ||
            "Registration failed"
      );
    }
  }
);

const initialState = {
  token: localStorage.getItem("token") || null,
  username: localStorage.getItem("username") || null,
  role: localStorage.getItem("role") || null,
  status: "idle",
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    logout: (state) => {
      state.token = null;
      state.username = null;
      state.role = null;
      state.status = "idle";
      state.error = null;

      localStorage.removeItem("token");
      localStorage.removeItem("username");
      localStorage.removeItem("role");
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.error = null;

        state.token = action.payload.token;
        state.username = action.payload.username;
        state.role = action.payload.role;

        if (action.payload.token) {
          localStorage.setItem("token", action.payload.token);
        }

        if (action.payload.username) {
          localStorage.setItem("username", action.payload.username);
        }

        if (action.payload.role) {
          localStorage.setItem("role", action.payload.role);
        }
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Login failed";
      })

      .addCase(registerUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(registerUser.fulfilled, (state) => {
        state.status = "succeeded";
        state.error = null;
      })

      .addCase(registerUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Registration failed";
      });
  },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;