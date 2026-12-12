import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

import {
  bookShipment as bookShipmentApi,
  getShipments,
  getMyShipments,
  assignCarrierToShipment,
  updateShipmentStatus,
} from "../../services/shipmentService";


/* =====================================================
   GET ALL SHIPMENTS
===================================================== */

export const fetchShipments =
  createAsyncThunk(
    "shipments/fetchAll",

    async (
      _,
      { rejectWithValue }
    ) => {

      try {

        const response =
          await getShipments();


        return Array.isArray(
          response.data
        )
          ? response.data
          : [];

      } catch (err) {

        return rejectWithValue(
          err.response?.data?.error ||
          err.response?.data?.message ||
          "Failed to load shipments"
        );

      }

    }
  );


/* =====================================================
   GET MY SHIPMENTS
===================================================== */

export const fetchMyShipments =
  createAsyncThunk(
    "shipments/fetchMine",

    async (
      _,
      { rejectWithValue }
    ) => {

      try {

        const response =
          await getMyShipments();


        return Array.isArray(
          response.data
        )
          ? response.data
          : [];

      } catch (err) {

        return rejectWithValue(
          err.response?.data?.error ||
          err.response?.data?.message ||
          "Failed to load your shipments"
        );

      }

    }
  );


/* =====================================================
   CREATE / BOOK SHIPMENT
===================================================== */

export const createShipment =
  createAsyncThunk(
    "shipments/create",

    async (
      payload,
      { rejectWithValue }
    ) => {

      try {

        const response =
          await bookShipmentApi(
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
          "Failed to book shipment"
        );

      }

    }
  );


/* =====================================================
   ASSIGN CARRIER
===================================================== */

export const assignCarrier =
  createAsyncThunk(
    "shipments/assignCarrier",

    async (
      {
        shipmentId,
        carrierId,
      },
      { rejectWithValue }
    ) => {

      try {

        /*
         * Call backend assignment API.
         */

        const response =
          await assignCarrierToShipment(
            shipmentId,
            carrierId
          );


        /*
         * Return BOTH:
         *
         * - backend response
         * - shipmentId
         * - carrierId
         *
         * This allows Redux to update the
         * selected shipment even if the backend
         * returns only a success message.
         */

        return {

          response:
            response.data,

          shipmentId,

          carrierId,

        };

      } catch (err) {

        return rejectWithValue(

          err.response?.data?.error ||
          err.response?.data?.message ||
          "Failed to assign carrier"

        );

      }

    }
  );


/* =====================================================
   UPDATE SHIPMENT STATUS
===================================================== */

export const updateStatus =
  createAsyncThunk(
    "shipments/updateStatus",

    async (
      {
        shipmentId,
        status,
      },
      { rejectWithValue }
    ) => {

      try {

        const response =
          await updateShipmentStatus(
            shipmentId,
            status
          );


        return {

          response:
            response.data,

          shipmentId,

          status,

        };

      } catch (err) {

        return rejectWithValue(

          err.response?.data?.error ||
          err.response?.data?.message ||
          "Failed to update status"

        );

      }

    }
  );


/* =====================================================
   SLICE
===================================================== */

const shipmentSlice =
  createSlice({

    name:
      "shipments",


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
           GET ALL SHIPMENTS
        ============================================== */

        builder

          .addCase(
            fetchShipments.pending,

            (state) => {

              state.status =
                "loading";

              state.error =
                null;

            }
          )


          .addCase(
            fetchShipments.fulfilled,

            (
              state,
              action
            ) => {

              state.status =
                "succeeded";

              state.items =
                action.payload;

              state.error =
                null;

            }
          )


          .addCase(
            fetchShipments.rejected,

            (
              state,
              action
            ) => {

              state.status =
                "failed";

              state.error =
                action.payload ||
                "Failed to load shipments";

            }
          );


        /* =============================================
           GET MY SHIPMENTS
        ============================================== */

        builder

          .addCase(
            fetchMyShipments.pending,

            (state) => {

              state.status =
                "loading";

              state.error =
                null;

            }
          )


          .addCase(
            fetchMyShipments.fulfilled,

            (
              state,
              action
            ) => {

              state.status =
                "succeeded";

              state.items =
                action.payload;

              state.error =
                null;

            }
          )


          .addCase(
            fetchMyShipments.rejected,

            (
              state,
              action
            ) => {

              state.status =
                "failed";

              state.error =
                action.payload ||
                "Failed to load your shipments";

            }
          );


        /* =============================================
           CREATE SHIPMENT
        ============================================== */

        builder

          .addCase(
            createShipment.pending,

            (state) => {

              state.status =
                "loading";

              state.error =
                null;

            }
          )


          .addCase(
            createShipment.fulfilled,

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
            createShipment.rejected,

            (
              state,
              action
            ) => {

              state.status =
                "failed";

              state.error =
                action.payload ||
                "Failed to book shipment";

            }
          );


        /* =============================================
           ASSIGN CARRIER
        ============================================== */

        builder

          .addCase(
            assignCarrier.pending,

            (
              state
            ) => {

              state.error =
                null;

            }
          )


          .addCase(
            assignCarrier.fulfilled,

            (
              state,
              action
            ) => {

              state.error =
                null;


              const {
                shipmentId,
                carrierId,
                response,
              } =
                action.payload;


              const index =
                state.items.findIndex(
                  (shipment) =>
                    String(
                      shipment.id
                    ) ===
                    String(
                      shipmentId
                    )
                );


              if (
                index === -1
              ) {

                return;

              }


              /*
               * Try to use the shipment
               * returned by the backend first.
               */

              const backendShipment =
                response?.data ||
                (
                  response?.id
                    ? response
                    : null
                );


              if (
                backendShipment &&
                backendShipment.id
              ) {

                state.items[index] =
                  {
                    ...state.items[index],
                    ...backendShipment,
                  };

                return;

              }


              /*
               * If backend doesn't return
               * the complete shipment, update
               * Redux locally with the selected
               * carrier ID.
               */

              state.items[index] =
                {
                  ...state.items[index],

                  carrierId:
                    carrierId,

                  carrier:
                    {
                      ...(
                        state.items[index]
                          .carrier ||
                        {}
                      ),

                      id:
                        carrierId,

                    },

                  status:
                    state.items[index]
                      .status ===
                      "PENDING"
                      ? "ASSIGNED"
                      : state.items[index]
                          .status,

                };

            }
          );


        /* =============================================
           ASSIGN CARRIER FAILED
        ============================================== */

        builder

          .addCase(
            assignCarrier.rejected,

            (
              state,
              action
            ) => {

              state.error =
                action.payload ||
                "Failed to assign carrier";

            }
          );


        /* =============================================
           UPDATE STATUS
        ============================================== */

        builder

          .addCase(
            updateStatus.fulfilled,

            (
              state,
              action
            ) => {

              const {
                shipmentId,
                status,
                response,
              } =
                action.payload;


              const index =
                state.items.findIndex(
                  (shipment) =>
                    String(
                      shipment.id
                    ) ===
                    String(
                      shipmentId
                    )
                );


              if (
                index === -1
              ) {

                return;

              }


              const backendShipment =
                response?.data ||
                (
                  response?.id
                    ? response
                    : null
                );


              if (
                backendShipment &&
                backendShipment.id
              ) {

                state.items[index] =
                  {
                    ...state.items[index],
                    ...backendShipment,
                  };

              } else {

                state.items[index] =
                  {
                    ...state.items[index],
                    status,
                  };

              }


              state.error =
                null;

            }
          );


        /* =============================================
           UPDATE STATUS FAILED
        ============================================== */

        builder

          .addCase(
            updateStatus.rejected,

            (
              state,
              action
            ) => {

              state.error =
                action.payload ||
                "Failed to update status";

            }
          );

      },

  });


export default shipmentSlice.reducer;