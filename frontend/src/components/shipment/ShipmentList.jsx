import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  fetchShipments,
  fetchMyShipments,
  assignCarrier,
  updateStatus,
} from "../../store/slices/shipmentSlice";

import {
  fetchCarriers,
} from "../../store/slices/carrierSlice";

import ShipmentForm from "./ShipmentForm";

import "./ShipmentList.css";


/* =========================================================
   NORMALIZE ROLE
========================================================= */

function normalizeRole(role) {

  return String(role || "")
    .trim()
    .toUpperCase()
    .replace(/^ROLE_/, "");

}


/* =========================================================
   COMPONENT
========================================================= */

export default function ShipmentList() {

  const dispatch =
    useDispatch();


  /* =========================================
     SHIPMENT REDUX
  ========================================== */

  const {
    items = [],
    status,
    error,
  } = useSelector(
    (state) =>
      state.shipments
  );


  /* =========================================
     AUTH REDUX
  ========================================== */

  const {
    role,
  } = useSelector(
    (state) =>
      state.auth
  );


  /* =========================================
     CARRIER REDUX
  ========================================== */

  const {
    items: carrierItems = [],
    status: carrierStatus,
    error: carrierError,
  } = useSelector(
    (state) =>
      state.carriers || {
        items: [],
        status: "idle",
        error: null,
      }
  );


  /* =========================================
     ROLE
  ========================================== */

  const normalizedRole =
    normalizeRole(
      role ||
      localStorage.getItem("role")
    );


  const isShipperClient =
    normalizedRole ===
    "SHIPPER_CLIENT";


  const isLogisticsManager =
    normalizedRole ===
    "LOGISTICS_MANAGER";


  const isDispatcher =
    normalizedRole ===
    "DISPATCHER";


  const isCarrierOperator =
    normalizedRole ===
    "CARRIER_OPERATOR";


  /* =========================================
     PERMISSIONS
  ========================================== */

  const canBookShipment =
    isShipperClient;


  const canAssignCarrier =
    isLogisticsManager ||
    isDispatcher;


  const canUpdateStatus =
    isLogisticsManager ||
    isDispatcher ||
    isCarrierOperator;


  /* =========================================
     COMPONENT STATE
  ========================================== */

  const [
    search,
    setSearch,
  ] = useState("");


  const [
    statusFilter,
    setStatusFilter,
  ] = useState("ALL");


  const [
    showForm,
    setShowForm,
  ] = useState(false);


  const [
    actionMessage,
    setActionMessage,
  ] = useState("");


  const [
    actionError,
    setActionError,
  ] = useState("");


  const [
    updatingCarrier,
    setUpdatingCarrier,
  ] = useState(null);


  const [
    updatingStatus,
    setUpdatingStatus,
  ] = useState(null);


  /* =========================================
     LOAD SHIPMENTS
  ========================================== */

  useEffect(() => {

    if (isShipperClient) {

      dispatch(
        fetchMyShipments()
      );

    } else {

      dispatch(
        fetchShipments()
      );

    }

  }, [
    dispatch,
    isShipperClient,
  ]);


  /* =========================================
     LOAD CARRIERS
  ========================================== */

  useEffect(() => {

    if (
      isDispatcher ||
      isLogisticsManager
    ) {

      dispatch(
        fetchCarriers()
      );

    }

  }, [
    dispatch,
    isDispatcher,
    isLogisticsManager,
  ]);


  /* =========================================
     SHIPMENTS
  ========================================== */

  const shipments =
    useMemo(
      () =>
        Array.isArray(items)
          ? items
          : [],
      [items]
    );


  /* =========================================
     CARRIERS
  ========================================== */

  const carriers =
    useMemo(
      () =>
        Array.isArray(
          carrierItems
        )
          ? carrierItems
          : [],
      [carrierItems]
    );


  /* =========================================
     SEARCH + FILTER
  ========================================== */

  const filteredShipments =
    useMemo(() => {

      const query =
        search
          .toLowerCase()
          .trim();


      return shipments.filter(
        (shipment) => {

          const trackingNumber =
            String(
              shipment.trackingNumber ||
              ""
            ).toLowerCase();


          const description =
            String(
              shipment.description ||
              ""
            ).toLowerCase();


          const origin =
            String(
              shipment.origin ||
              ""
            ).toLowerCase();


          const destination =
            String(
              shipment.destination ||
              ""
            ).toLowerCase();


          const shipper =
            String(
              shipment.shipper ||
              ""
            ).toLowerCase();


          const matchesSearch =
            !query ||
            trackingNumber.includes(
              query
            ) ||
            description.includes(
              query
            ) ||
            origin.includes(
              query
            ) ||
            destination.includes(
              query
            ) ||
            shipper.includes(
              query
            );


          const currentStatus =
            String(
              shipment.status ||
              "PENDING"
            ).toUpperCase();


          const matchesStatus =
            statusFilter ===
              "ALL" ||
            currentStatus ===
              statusFilter;


          return (
            matchesSearch &&
            matchesStatus
          );

        }
      );

    }, [
      shipments,
      search,
      statusFilter,
    ]);


  /* =========================================
     STATISTICS
  ========================================== */

  const shipmentStats =
    useMemo(() => {

      const total =
        shipments.length;


      const assigned =
        shipments.filter(
          (shipment) =>
            String(
              shipment.status ||
              ""
            ).toUpperCase() ===
            "ASSIGNED"
        ).length;


      const inTransit =
        shipments.filter(
          (shipment) =>
            String(
              shipment.status ||
              ""
            ).toUpperCase() ===
            "IN_TRANSIT"
        ).length;


      const delivered =
        shipments.filter(
          (shipment) =>
            String(
              shipment.status ||
              ""
            ).toUpperCase() ===
            "DELIVERED"
        ).length;


      const cancelled =
        shipments.filter(
          (shipment) =>
            String(
              shipment.status ||
              ""
            ).toUpperCase() ===
            "CANCELLED"
        ).length;


      const pending =
        shipments.filter(
          (shipment) => {

            const currentStatus =
              String(
                shipment.status ||
                ""
              ).toUpperCase();


            return ![
              "ASSIGNED",
              "IN_TRANSIT",
              "DELIVERED",
              "CANCELLED",
            ].includes(
              currentStatus
            );

          }
        ).length;


      return {
        total,
        assigned,
        inTransit,
        delivered,
        cancelled,
        pending,
      };

    }, [shipments]);


  /* =========================================
     STATUS CLASS
  ========================================== */

  const getStatusClass =
    (value) => {

      const currentStatus =
        String(
          value ||
          "PENDING"
        ).toUpperCase();


      switch (
        currentStatus
      ) {

        case "DELIVERED":
          return "shipment-status delivered";

        case "ASSIGNED":
          return "shipment-status assigned";

        case "IN_TRANSIT":
          return "shipment-status transit";

        case "CANCELLED":
          return "shipment-status cancelled";

        default:
          return "shipment-status pending";

      }

    };


  /* =========================================
     STATUS LABEL
  ========================================== */

  const getStatusLabel =
    (value) => {

      return String(
        value ||
        "PENDING"
      )
        .replace(
          /_/g,
          " "
        )
        .toUpperCase();

    };


  /* =========================================
     CARRIER NAME
  ========================================== */

  const getCarrierName =
    (carrier) => {

      return (
        carrier?.name ||
        carrier?.carrierName ||
        carrier?.companyName ||
        carrier?.username ||
        carrier?.user?.name ||
        carrier?.user?.username ||
        `Carrier #${carrier?.id}`
      );

    };


  /* =========================================
     GET CURRENT CARRIER ID
  ========================================== */

  const getCarrierId =
    (shipment) => {

      return String(
        shipment?.carrier?.id ??
        shipment?.carrierId ??
        shipment?.carrier?.user?.id ??
        ""
      );

    };


  /* =========================================
     MESSAGES
  ========================================== */

  const clearMessages =
    () => {

      setActionMessage("");

      setActionError("");

    };


  /* =========================================
     BOOK SHIPMENT
  ========================================== */

  const openBookingForm =
    () => {

      clearMessages();

      setShowForm(true);

    };


  const closeBookingForm =
    () => {

      setShowForm(false);

    };


  /* =========================================
     SHIPMENT CREATED
  ========================================== */

  const handleShipmentCreated =
    async (
      message
    ) => {

      setShowForm(false);

      setActionError("");

      setActionMessage(
        message ||
        "Shipment booked successfully."
      );


      try {

        if (
          isShipperClient
        ) {

          await dispatch(
            fetchMyShipments()
          ).unwrap();

        } else {

          await dispatch(
            fetchShipments()
          ).unwrap();

        }

      } catch (err) {

        console.error(
          "Failed to refresh shipments:",
          err
        );

      }

    };


  /* =========================================
     ASSIGN CARRIER
  ========================================== */

  const handleCarrierChange =
    async (
      shipmentId,
      carrierId
    ) => {

      if (!carrierId) {
        return;
      }


      clearMessages();

      setUpdatingCarrier(
        shipmentId
      );


      try {

        await dispatch(
          assignCarrier({
            shipmentId,
            carrierId,
          })
        ).unwrap();


        setActionMessage(
          "Carrier assigned successfully."
        );


      } catch (err) {

        setActionError(
          typeof err ===
            "string"
            ? err
            : err?.error ||
              err?.message ||
              "Failed to assign carrier"
        );

      } finally {

        setUpdatingCarrier(
          null
        );

      }

    };


  /* =========================================
     UPDATE STATUS
  ========================================== */

  const handleStatusChange =
    async (
      shipmentId,
      newStatus
    ) => {

      if (!newStatus) {
        return;
      }


      clearMessages();

      setUpdatingStatus(
        shipmentId
      );


      try {

        await dispatch(
          updateStatus({
            shipmentId,
            status: newStatus,
          })
        ).unwrap();


        setActionMessage(
          "Shipment status updated successfully."
        );


      } catch (err) {

        setActionError(
          typeof err ===
            "string"
            ? err
            : err?.error ||
              err?.message ||
              "Failed to update status"
        );

      } finally {

        setUpdatingStatus(
          null
        );

      }

    };


  /* =========================================
     REFRESH
  ========================================== */

  const handleRefresh =
    async () => {

      clearMessages();


      try {

        if (
          isShipperClient
        ) {

          await dispatch(
            fetchMyShipments()
          ).unwrap();

        } else {

          await dispatch(
            fetchShipments()
          ).unwrap();

        }


        if (
          canAssignCarrier
        ) {

          await dispatch(
            fetchCarriers()
          ).unwrap();

        }


        setActionMessage(
          "Shipment list refreshed successfully."
        );


      } catch (err) {

        setActionError(
          typeof err ===
            "string"
            ? err
            : err?.error ||
              err?.message ||
              "Failed to refresh shipments"
        );

      }

    };


  /* =========================================
     SEARCH
  ========================================== */

  const handleClearSearch =
    () => {

      setSearch("");

    };


  const handleClearFilters =
    () => {

      setSearch("");

      setStatusFilter(
        "ALL"
      );

    };


  /* =========================================================
     RENDER
  ========================================================= */

  return (

    <div className="shipment-page">


      {/* =====================================
          HEADER
      ====================================== */}

      <div className="shipment-page-header">

        <div className="shipment-header-text">

          <span className="shipment-eyebrow">

            {isShipperClient
              ? "SHIPPER OPERATIONS"
              : isCarrierOperator
              ? "CARRIER OPERATIONS"
              : "LOGISTICS OPERATIONS"}

          </span>


          <h1>

            {isShipperClient
              ? "My Shipments"
              : isCarrierOperator
              ? "Shipment Operations"
              : "Shipment Management"}

          </h1>


          <p>

            {isShipperClient
              ? "Book, track and manage your shipments from one place."
              : isCarrierOperator
              ? "View client shipments and update their delivery status."
              : "View, monitor and manage shipment activity from one place."}

          </p>

        </div>


        <div className="shipment-header-actions">

          <button
            type="button"
            className="shipment-refresh-button"
            onClick={
              handleRefresh
            }
            disabled={
              status ===
              "loading"
            }
          >

            <span>
              ↻
            </span>

            {status ===
            "loading"
              ? "Refreshing..."
              : "Refresh"}

          </button>


          {canBookShipment && (

            <button
              type="button"
              className="shipment-add-button"
              onClick={
                openBookingForm
              }
            >

              <span>
                +
              </span>

              Book Shipment

            </button>

          )}

        </div>

      </div>


      {/* =====================================
          ALERTS
      ====================================== */}

      {error && (

        <div className="shipment-alert error">

          <div className="shipment-alert-symbol">
            !
          </div>

          <div>

            <strong>
              Unable to load shipments
            </strong>

            <p>
              {error}
            </p>

          </div>

        </div>

      )}


      {carrierError &&
        canAssignCarrier && (

        <div className="shipment-alert error">

          <div className="shipment-alert-symbol">
            !
          </div>

          <div>

            <strong>
              Unable to load carriers
            </strong>

            <p>
              {carrierError}
            </p>

          </div>

        </div>

      )}


      {actionError && (

        <div className="shipment-alert error">

          <div className="shipment-alert-symbol">
            !
          </div>

          <div>

            <strong>
              Operation failed
            </strong>

            <p>
              {actionError}
            </p>

          </div>

        </div>

      )}


      {actionMessage && (

        <div className="shipment-alert success">

          <div className="shipment-alert-symbol">
            ✓
          </div>

          <div>

            <strong>
              Success
            </strong>

            <p>
              {actionMessage}
            </p>

          </div>

        </div>

      )}


      {/* =====================================
          STATISTICS
      ====================================== */}

      <div className="shipment-stats">

        <div className="shipment-stat-card">

          <div className="shipment-stat-icon total">
            <span>▣</span>
          </div>

          <div>

            <span className="shipment-stat-label">
              Total Shipments
            </span>

            <strong>
              {shipmentStats.total}
            </strong>

            <small>

              {isShipperClient
                ? "Your shipments"
                : isCarrierOperator
                ? "Client shipments"
                : "All shipments"}

            </small>

          </div>

        </div>


        <div className="shipment-stat-card">

          <div className="shipment-stat-icon assigned">
            <span>↗</span>
          </div>

          <div>

            <span className="shipment-stat-label">
              Assigned
            </span>

            <strong>
              {shipmentStats.assigned}
            </strong>

            <small>
              Carrier assigned
            </small>

          </div>

        </div>


        <div className="shipment-stat-card">

          <div className="shipment-stat-icon transit">
            <span>→</span>
          </div>

          <div>

            <span className="shipment-stat-label">
              In Transit
            </span>

            <strong>
              {shipmentStats.inTransit}
            </strong>

            <small>
              Currently moving
            </small>

          </div>

        </div>


        <div className="shipment-stat-card">

          <div className="shipment-stat-icon delivered">
            <span>✓</span>
          </div>

          <div>

            <span className="shipment-stat-label">
              Delivered
            </span>

            <strong>
              {shipmentStats.delivered}
            </strong>

            <small>
              Successfully completed
            </small>

          </div>

        </div>

      </div>


      {/* =====================================
          SHIPMENT DIRECTORY
      ====================================== */}

      <div className="shipment-card">

        <div className="shipment-card-header">

          <div>

            <h2>

              {isShipperClient
                ? "My Shipment Directory"
                : isCarrierOperator
                ? "Client Shipment Directory"
                : "Shipment Directory"}

            </h2>


            <p>

              {isShipperClient
                ? "View and track your booked shipments."
                : isCarrierOperator
                ? "View client-booked shipments and update shipment status."
                : "View, search and manage shipment activity."}

            </p>

          </div>


          <div className="shipment-count">

            {filteredShipments.length} shipment
            {filteredShipments.length !== 1
              ? "s"
              : ""}

          </div>

        </div>


        {/* ===================================
            TOOLBAR
        ==================================== */}

        <div className="shipment-toolbar">

          <div className="shipment-search">

            <span className="search-icon">
              ⌕
            </span>

            <input
              type="text"
              value={search}
              placeholder="Search tracking number, shipper or location..."
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />


            {search && (

              <button
                type="button"
                className="clear-search"
                onClick={
                  handleClearSearch
                }
                aria-label="Clear search"
              >
                ×
              </button>

            )}

          </div>


          <div className="shipment-filter">

            <label>
              STATUS
            </label>

            <select
              value={
                statusFilter
              }
              onChange={(e) =>
                setStatusFilter(
                  e.target.value
                )
              }
            >

              <option value="ALL">
                All Shipments
              </option>

              <option value="PENDING">
                Pending
              </option>

              <option value="ASSIGNED">
                Assigned
              </option>

              <option value="IN_TRANSIT">
                In Transit
              </option>

              <option value="DELIVERED">
                Delivered
              </option>

              <option value="CANCELLED">
                Dropped / Cancelled
              </option>

            </select>

          </div>

        </div>


        {/* ===================================
            FILTER SUMMARY
        ==================================== */}

        {(search ||
          statusFilter !==
            "ALL") && (

          <div className="shipment-filter-summary">

            <span>

              Showing{" "}

              <strong>
                {filteredShipments.length}
              </strong>

              {" "}of{" "}

              <strong>
                {shipments.length}
              </strong>

              {" "}shipments

            </span>


            <button
              type="button"
              onClick={
                handleClearFilters
              }
            >
              Clear filters
            </button>

          </div>

        )}


        {/* ===================================
            LOADING
        ==================================== */}

        {status ===
          "loading" && (

          <div className="shipment-loading">

            <div className="shipment-spinner" />

            <span>
              Loading shipments...
            </span>

          </div>

        )}


        {/* ===================================
            TABLE
        ==================================== */}

        <div className="shipment-table-wrapper">

          <table className="shipment-table">

            <thead>

              <tr>

                <th>
                  Tracking #
                </th>

                <th>
                  Shipment
                </th>

                <th>
                  Status
                </th>


                {canAssignCarrier && (

                  <th>
                    Assign Carrier
                  </th>

                )}


                {canUpdateStatus && (

                  <th>
                    Update Status
                  </th>

                )}

              </tr>

            </thead>


            <tbody>

              {filteredShipments.length >
              0 ? (

                filteredShipments.map(
                  (shipment) => {

                    const carrierId =
                      getCarrierId(
                        shipment
                      );


                    const currentStatus =
                      String(
                        shipment.status ||
                        "PENDING"
                      ).toUpperCase();


                    const isCarrierUpdating =
                      updatingCarrier ===
                      shipment.id;


                    const isStatusUpdating =
                      updatingStatus ===
                      shipment.id;


                    return (

                      <tr
                        key={
                          shipment.id
                        }
                      >

                        {/* TRACKING */}

                        <td>

                          <div className="tracking-cell">

                            <div className="tracking-icon">
                              #
                            </div>

                            <div>

                              <strong>
                                {
                                  shipment.trackingNumber ||
                                  "-"
                                }
                              </strong>

                              <small>
                                ID #
                                {shipment.id}
                              </small>

                            </div>

                          </div>

                        </td>


                        {/* SHIPMENT */}

                        <td>

                          <div className="shipment-description">

                            <strong>
                              {
                                shipment.description ||
                                "General Cargo"
                              }
                            </strong>

                            <small>
                              Standard shipment
                            </small>

                          </div>

                        </td>


                        {/* STATUS */}

                        <td>

                          <span
                            className={getStatusClass(
                              currentStatus
                            )}
                          >

                            <span className="status-dot" />

                            {
                              getStatusLabel(
                                currentStatus
                              )
                            }

                          </span>

                        </td>


                        {/* ASSIGN CARRIER */}

                        {canAssignCarrier && (

                          <td>

                            <select
                              className="shipment-select"
                              value={
                                carrierId
                              }
                              disabled={
                                isCarrierUpdating ||
                                carrierStatus ===
                                  "loading"
                              }
                              onChange={(e) =>
                                handleCarrierChange(
                                  shipment.id,
                                  e.target.value
                                )
                              }
                            >

                              <option value="">

                                {isCarrierUpdating
                                  ? "Assigning..."
                                  : carrierStatus ===
                                    "loading"
                                  ? "Loading carriers..."
                                  : carriers.length ===
                                    0
                                  ? "No carriers available"
                                  : "Select carrier"}

                              </option>


                              {carriers.map(
                                (carrier) => (

                                  <option
                                    key={
                                      carrier.id
                                    }
                                    value={
                                      String(
                                        carrier.id
                                      )
                                    }
                                  >

                                    {
                                      getCarrierName(
                                        carrier
                                      )
                                    }

                                  </option>

                                )
                              )}

                            </select>

                          </td>

                        )}


                        {/* UPDATE STATUS */}

                        {canUpdateStatus && (

                          <td>

                            <select
                              className="shipment-status-select"
                              value={
                                currentStatus
                              }
                              disabled={
                                isStatusUpdating
                              }
                              onChange={(e) =>
                                handleStatusChange(
                                  shipment.id,
                                  e.target.value
                                )
                              }
                            >

                              <option value="PENDING">
                                PENDING
                              </option>

                              <option value="ASSIGNED">
                                ASSIGNED
                              </option>

                              <option value="IN_TRANSIT">
                                IN TRANSIT
                              </option>

                              <option value="DELIVERED">
                                DELIVERED
                              </option>

                              <option value="CANCELLED">
                                DROPPED / CANCELLED
                              </option>

                            </select>

                          </td>

                        )}

                      </tr>

                    );

                  }
                )

              ) : (

                <tr>

                  <td
                    colSpan={
                      3 +
                      (canAssignCarrier
                        ? 1
                        : 0) +
                      (canUpdateStatus
                        ? 1
                        : 0)
                    }
                  >

                    <div className="shipment-empty">

                      <div className="empty-icon">
                        ▣
                      </div>

                      <strong>
                        No shipments found
                      </strong>

                      <span>

                        {search ||
                        statusFilter !==
                          "ALL"

                          ? "Try changing your search or filter."
                          : isCarrierOperator
                          ? "There are currently no client shipments to display."
                          : isShipperClient
                          ? "You have not booked any shipments yet."
                          : "There are currently no shipments to display."}

                      </span>


                      {search ||
                      statusFilter !==
                        "ALL" ? (

                        <button
                          type="button"
                          onClick={
                            handleClearFilters
                          }
                        >
                          Clear filters
                        </button>

                      ) : (

                        canBookShipment && (

                          <button
                            type="button"
                            onClick={
                              openBookingForm
                            }
                            className="book-shipment-button"
                          >
                            + Book Shipment
                          </button>

                        )

                      )}

                    </div>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* =====================================
          BOOK SHIPMENT MODAL
      ====================================== */}

      {showForm && (

        <div
          className="shipment-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="shipment-modal-title"
        >

          <div className="shipment-modal">

            <div className="shipment-modal-header">

              <div>

                <span>
                  SHIPMENT BOOKING
                </span>

                <h2 id="shipment-modal-title">
                  Book Shipment
                </h2>

              </div>


              <button
                type="button"
                className="shipment-modal-close"
                onClick={
                  closeBookingForm
                }
                aria-label="Close booking form"
              >
                ×
              </button>

            </div>


            <ShipmentForm
              onCancel={
                closeBookingForm
              }
              onSuccess={
                handleShipmentCreated
              }
            />

          </div>

        </div>

      )}

    </div>

  );

}