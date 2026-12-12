import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getUsers, assignUserWarehouse } from "../../services/userService";

export const fetchUsers = createAsyncThunk(
  "users/fetchAll",
  async (role, { rejectWithValue }) => {
    try {
      const response = await getUsers(role);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || "Failed to load users");
    }
  }
);

export const assignWarehouseToUser = createAsyncThunk(
  "users/assignWarehouse",
  async ({ userId, warehouseId }, { rejectWithValue }) => {
    try {
      const response = await assignUserWarehouse(userId, warehouseId);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || "Failed to assign warehouse");
    }
  }
);

const userSlice = createSlice({
  name: "users",
  initialState: { items: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(assignWarehouseToUser.fulfilled, (state, action) => {
        const idx = state.items.findIndex((u) => u.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      });
  },
});

export default userSlice.reducer;