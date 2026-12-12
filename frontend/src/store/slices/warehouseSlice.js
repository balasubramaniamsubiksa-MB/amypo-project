import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

/*
 * GET ALL WAREHOUSES
 */
export const fetchWarehouses = createAsyncThunk(
  "warehouses/fetchWarehouses",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/warehouses");

      return response.data;
    } catch (error) {
      if (error?.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        localStorage.removeItem("role");

        return rejectWithValue(
          "Session expired. Please login again."
        );
      }

      if (error?.response?.status === 500) {
        return rejectWithValue(
          "Failed to load warehouses"
        );
      }

      return rejectWithValue(
        error?.response?.data?.error ||
        "Failed to load warehouses"
      );
    }
  }
);


/*
 * CREATE WAREHOUSE
 */
export const addWarehouse = createAsyncThunk(
  "warehouses/addWarehouse",
  async (warehouse, { rejectWithValue }) => {
    try {
      const response = await api.post(
        "/warehouses",
        warehouse
      );

      return response.data;
    } catch (error) {
      if (error?.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        localStorage.removeItem("role");

        return rejectWithValue(
          "Session expired. Please login again."
        );
      }

      return rejectWithValue(
        error?.response?.data?.error ||
        "Failed to create warehouse"
      );
    }
  }
);


/*
 * UPDATE WAREHOUSE CAPACITY
 */
export const updateWarehouse = createAsyncThunk(
  "warehouses/updateWarehouse",

  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await api.patch(
        `/warehouses/${id}/capacity`,
        {
          maxCapacity: Number(data.maxWeightCapacity),
        }
      );

      return response.data;
    } catch (error) {
      if (error?.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        localStorage.removeItem("role");

        return rejectWithValue(
          "Session expired. Please login again."
        );
      }

      return rejectWithValue(
        error?.response?.data?.error ||
        "Failed to update warehouse capacity"
      );
    }
  }
);


/*
 * DELETE WAREHOUSE
 */
export const removeWarehouse = createAsyncThunk(
  "warehouses/removeWarehouse",

  async (id, { rejectWithValue }) => {
    try {
      const response = await api.delete(
        `/warehouses/${id}`
      );

      return response.data;
    } catch (error) {
      if (error?.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        localStorage.removeItem("role");

        return rejectWithValue(
          "Session expired. Please login again."
        );
      }

      return rejectWithValue(
        error?.response?.data?.error ||
        "Failed to delete warehouse"
      );
    }
  }
);


/*
 * INITIAL STATE
 */
const initialState = {
  items: [],
  status: "idle",
  error: null,
};


/*
 * SLICE
 */
const warehouseSlice = createSlice({
  name: "warehouses",

  initialState,

  reducers: {},

  extraReducers: (builder) => {

    /*
     * FETCH
     */
    builder
      .addCase(
        fetchWarehouses.pending,
        (state) => {
          state.status = "loading";
          state.error = null;
        }
      )

      .addCase(
        fetchWarehouses.fulfilled,
        (state, action) => {
          state.status = "succeeded";

          state.items = Array.isArray(action.payload)
            ? action.payload
            : [];

          state.error = null;
        }
      )

      .addCase(
        fetchWarehouses.rejected,
        (state, action) => {
          state.status = "failed";

          state.error =
            action.payload ||
            "Failed to load warehouses";
        }
      );


    /*
     * CREATE
     */
    builder
      .addCase(
        addWarehouse.pending,
        (state) => {
          state.status = "loading";
          state.error = null;
        }
      )

      .addCase(
        addWarehouse.fulfilled,
        (state) => {
          state.status = "succeeded";
          state.error = null;
        }
      )

      .addCase(
        addWarehouse.rejected,
        (state, action) => {
          state.status = "failed";

          state.error =
            action.payload ||
            "Failed to create warehouse";
        }
      );


    /*
     * UPDATE CAPACITY
     */
    builder
      .addCase(
        updateWarehouse.pending,
        (state) => {
          state.status = "loading";
          state.error = null;
        }
      )

      .addCase(
        updateWarehouse.fulfilled,
        (state) => {
          state.status = "succeeded";
          state.error = null;
        }
      )

      .addCase(
        updateWarehouse.rejected,
        (state, action) => {
          state.status = "failed";

          state.error =
            action.payload ||
            "Failed to update warehouse capacity";
        }
      );


    /*
     * DELETE
     */
    builder
      .addCase(
        removeWarehouse.pending,
        (state) => {
          state.status = "loading";
          state.error = null;
        }
      )

      .addCase(
        removeWarehouse.fulfilled,
        (state) => {
          state.status = "succeeded";
          state.error = null;
        }
      )

      .addCase(
        removeWarehouse.rejected,
        (state, action) => {
          state.status = "failed";

          state.error =
            action.payload ||
            "Failed to delete warehouse";
        }
      );
  },
});

export default warehouseSlice.reducer;