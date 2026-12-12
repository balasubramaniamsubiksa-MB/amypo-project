import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

import {
  getAllCarriers,
  createCarrier as createCarrierApi,
  deleteCarrier as deleteCarrierApi,
} from "../../services/carrierService";


/* =====================================================
   FETCH ALL CARRIERS
===================================================== */

export const fetchCarriers =
  createAsyncThunk(

    "carriers/fetchAll",

    async (
      _,
      { rejectWithValue }
    ) => {

      try {

        const response =
          await getAllCarriers();


        /*
         * Support both:
         *
         * response.data
         *
         * and
         *
         * response.data.data
         */

        const data =
          Array.isArray(
            response.data
          )
            ? response.data
            : Array.isArray(
                response.data?.data
              )
              ? response.data.data
              : [];


        return data;

      } catch (err) {

        return rejectWithValue(

          err.response?.data?.error ||
          err.response?.data?.message ||
          "Failed to load carriers"

        );

      }

    }

  );


/* =====================================================
   ADD CARRIER
===================================================== */

export const addCarrier =
  createAsyncThunk(

    "carriers/add",

    async (
      payload,
      { rejectWithValue }
    ) => {

      try {

        const response =
          await createCarrierApi(
            payload
          );


        return (
          response.data?.data ||
          response.data
        );

      } catch (err) {

        return rejectWithValue(

          err.response?.data?.error ||
          err.response?.data?.message ||
          "Failed to create carrier"

        );

      }

    }

  );


/* =====================================================
   DELETE CARRIER
===================================================== */

export const removeCarrier =
  createAsyncThunk(

    "carriers/remove",

    async (
      id,
      { rejectWithValue }
    ) => {

      try {

        await deleteCarrierApi(
          id
        );


        return id;

      } catch (err) {

        return rejectWithValue(

          err.response?.data?.error ||
          err.response?.data?.message ||
          "Failed to delete carrier"

        );

      }

    }

  );


/* =====================================================
   SLICE
===================================================== */

const carrierSlice =
  createSlice({

    name:
      "carriers",


    initialState: {

      items: [],

      status:
        "idle",

      error:
        null,

    },


    reducers: {},


    extraReducers:
      (builder) => {


        /* =============================================
           FETCH CARRIERS
        ============================================== */

        builder

          .addCase(
            fetchCarriers.pending,

            (state) => {

              state.status =
                "loading";

              state.error =
                null;

            }
          )


          .addCase(
            fetchCarriers.fulfilled,

            (
              state,
              action
            ) => {

              state.status =
                "succeeded";

              state.error =
                null;

              state.items =
                action.payload;

            }
          )


          .addCase(
            fetchCarriers.rejected,

            (
              state,
              action
            ) => {

              state.status =
                "failed";

              state.error =
                action.payload ||
                "Failed to load carriers";

            }
          );


        /* =============================================
           ADD CARRIER
        ============================================== */

        builder

          .addCase(
            addCarrier.pending,

            (state) => {

              state.status =
                "loading";

              state.error =
                null;

            }
          )


          .addCase(
            addCarrier.fulfilled,

            (
              state,
              action
            ) => {

              state.status =
                "succeeded";

              state.error =
                null;


              if (
                action.payload
              ) {

                state.items.push(
                  action.payload
                );

              }

            }
          )


          .addCase(
            addCarrier.rejected,

            (
              state,
              action
            ) => {

              state.status =
                "failed";

              state.error =
                action.payload ||
                "Failed to create carrier";

            }
          );


        /* =============================================
           DELETE CARRIER
        ============================================== */

        builder

          .addCase(
            removeCarrier.pending,

            (state) => {

              state.status =
                "loading";

              state.error =
                null;

            }
          )


          .addCase(
            removeCarrier.fulfilled,

            (
              state,
              action
            ) => {

              state.status =
                "succeeded";

              state.error =
                null;


              state.items =
                state.items.filter(
                  (carrier) =>
                    String(
                      carrier.id
                    ) !==
                    String(
                      action.payload
                    )
                );

            }
          )


          .addCase(
            removeCarrier.rejected,

            (
              state,
              action
            ) => {

              state.status =
                "failed";

              state.error =
                action.payload ||
                "Failed to delete carrier";

            }
          );

      },

  });


export default carrierSlice.reducer;