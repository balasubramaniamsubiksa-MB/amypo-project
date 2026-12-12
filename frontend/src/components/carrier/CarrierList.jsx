import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchCarriers,
  addCarrier,
  removeCarrier,
} from "../../store/slices/carrierSlice";

import "./CarrierList.css";

export default function CarrierList() {
  const dispatch = useDispatch();

  const { items, status, error } = useSelector(
    (state) => state.carriers
  );

  const { role } = useSelector(
    (state) => state.auth
  );

  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    name: "",
    contactNumber: "",
    fleetType: "",
    status: "ACTIVE",
    rating: 5,
  });

  const [successMessage, setSuccessMessage] = useState("");
  const [warningMessage, setWarningMessage] = useState("");

  useEffect(() => {
    dispatch(fetchCarriers());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      setWarningMessage(error);
    }
  }, [error]);

  const resetForm = () => {
    setForm({
      name: "",
      contactNumber: "",
      fleetType: "",
      status: "ACTIVE",
      rating: 5,
    });
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccessMessage("");
    setWarningMessage("");

    try {
      await dispatch(
        addCarrier({
          ...form,
          rating: Number(form.rating),
        })
      ).unwrap();

      setSuccessMessage("Carrier created successfully.");

      setShowModal(false);
      resetForm();

      dispatch(fetchCarriers());
    } catch (err) {
      setWarningMessage(
        typeof err === "string"
          ? err
          : err?.message || "Failed to create carrier."
      );
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this carrier?"
    );

    if (!confirmed) return;

    setSuccessMessage("");
    setWarningMessage("");

    try {
      await dispatch(removeCarrier(id)).unwrap();

      setSuccessMessage("Carrier deleted successfully.");

      dispatch(fetchCarriers());
    } catch (err) {
      setWarningMessage(
        typeof err === "string"
          ? err
          : err?.message || "Failed to delete carrier."
      );
    }
  };

  const carrierItems = Array.isArray(items) ? items : [];

  const totalCarriers = carrierItems.length;

  const activeCarriers = carrierItems.filter(
    (carrier) =>
      String(carrier.status).toUpperCase() === "ACTIVE"
  ).length;

  const averageRating =
    totalCarriers > 0
      ? (
          carrierItems.reduce(
            (sum, carrier) =>
              sum + Number(carrier.rating || 0),
            0
          ) / totalCarriers
        ).toFixed(1)
      : "0.0";

  const getInitials = (name = "") => {
    return (
      name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join("") || "C"
    );
  };

  const getStatusClass = (carrierStatus) => {
    return String(carrierStatus).toUpperCase() === "ACTIVE"
      ? "carrier-status active"
      : "carrier-status inactive";
  };

  return (
    <div className="carrier-page">

      {/* HEADER */}
      <div className="carrier-page-header">
        <div>
          <span className="carrier-eyebrow">
            LOGISTICS NETWORK
          </span>

          <h1>Carrier Management</h1>

          <p>
            Manage, monitor and maintain your transportation
            partners.
          </p>
        </div>

        {role === "LOGISTICS_MANAGER" && (
          <button
            className="carrier-add-button"
            type="button"
            onClick={() => {
              resetForm();
              setSuccessMessage("");
              setWarningMessage("");
              setShowModal(true);
            }}
          >
            <span>+</span>
            Add Carrier
          </button>
        )}
      </div>

      {/* ALERTS */}
      {successMessage && (
        <div className="carrier-alert success">
          <span>✓</span>
          {successMessage}
        </div>
      )}

      {warningMessage && (
        <div className="carrier-alert danger">
          <span>!</span>
          {warningMessage}
        </div>
      )}

      {/* STATS */}
      <section className="carrier-stats-grid">

        <article className="carrier-stat-card">
          <div className="carrier-stat-icon">
            ▣
          </div>

          <div>
            <span>Total Carriers</span>
            <strong>{totalCarriers}</strong>
            <small>Registered partners</small>
          </div>
        </article>

        <article className="carrier-stat-card">
          <div className="carrier-stat-icon">
            ✓
          </div>

          <div>
            <span>Active Carriers</span>
            <strong>{activeCarriers}</strong>
            <small>Currently operational</small>
          </div>
        </article>

        <article className="carrier-stat-card">
          <div className="carrier-stat-icon">
            ★
          </div>

          <div>
            <span>Average Rating</span>
            <strong>{averageRating}</strong>
            <small>Network performance</small>
          </div>
        </article>

      </section>

      {/* TABLE CARD */}
      <section className="carrier-table-card">

        <div className="carrier-table-heading">
          <div>
            <h2>Carrier Directory</h2>
            <p>
              View and manage transportation service providers
            </p>
          </div>

          <span className="carrier-count">
            {totalCarriers} carriers
          </span>
        </div>

        {status === "loading" && (
          <div className="carrier-loading">
            Loading carriers...
          </div>
        )}

        <div className="carrier-table-wrapper">
          <table className="carrier-table">

            <thead>
              <tr>
                <th>Carrier</th>
                <th>Contact Number</th>
                <th>Fleet Type</th>
                <th>Status</th>
                <th>Rating</th>

                {role === "LOGISTICS_MANAGER" && (
                  <th>Actions</th>
                )}
              </tr>
            </thead>

            <tbody>
              {carrierItems.length > 0 ? (
                carrierItems.map((carrier) => (
                  <tr key={carrier.id}>

                    <td>
                      <div className="carrier-name-cell">

                        <div className="carrier-avatar">
                          {getInitials(
                            carrier.name ||
                              carrier.carrierName
                          )}
                        </div>

                        <div>
                          <strong>
                            {carrier.name ||
                              carrier.carrierName ||
                              "Unnamed Carrier"}
                          </strong>

                          <span>
                            ID #{carrier.id}
                          </span>
                        </div>

                      </div>
                    </td>

                    <td>
                      <span className="carrier-contact">
                        {carrier.contactNumber || "-"}
                      </span>
                    </td>

                    <td>
                      <span className="carrier-fleet">
                        {carrier.fleetType || "-"}
                      </span>
                    </td>

                    <td>
                      <span
                        className={getStatusClass(
                          carrier.status
                        )}
                      >
                        <span className="carrier-status-dot" />

                        {carrier.status || "UNKNOWN"}
                      </span>
                    </td>

                    <td>
                      <div className="carrier-rating">
                        <span>★</span>
                        <strong>
                          {Number(
                            carrier.rating || 0
                          ).toFixed(1)}
                        </strong>
                      </div>
                    </td>

                    {role === "LOGISTICS_MANAGER" && (
                      <td>
                        <button
                          type="button"
                          className="carrier-delete-button"
                          onClick={() =>
                            handleDelete(carrier.id)
                          }
                        >
                          <span>🗑</span>
                          Delete
                        </button>
                      </td>
                    )}

                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={
                      role === "LOGISTICS_MANAGER"
                        ? 6
                        : 5
                    }
                  >
                    <div className="carrier-empty-state">
                      <div className="carrier-empty-icon">
                        🚚
                      </div>

                      <strong>
                        No carriers found
                      </strong>

                      <span>
                        Add your first carrier to begin
                        managing your logistics network.
                      </span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

      </section>

      {/* CREATE MODAL */}
      {showModal && (
        <div className="carrier-modal-overlay">

          <div className="carrier-modal">

            <div className="carrier-modal-header">
              <div>
                <span>NEW TRANSPORT PARTNER</span>
                <h2>Add Carrier</h2>
              </div>

              <button
                type="button"
                className="carrier-modal-close"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="carrier-form-grid">

                <div className="carrier-form-group full">
                  <label>Carrier Name</label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter carrier name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="carrier-form-group">
                  <label>Contact Number</label>

                  <input
                    type="text"
                    name="contactNumber"
                    placeholder="Enter contact number"
                    value={form.contactNumber}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="carrier-form-group">
                  <label>Fleet Type</label>

                  <input
                    type="text"
                    name="fleetType"
                    placeholder="e.g. Trucks"
                    value={form.fleetType}
                    onChange={handleChange}
                  />
                </div>

                <div className="carrier-form-group">
                  <label>Status</label>

                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option value="ACTIVE">
                      Active
                    </option>

                    <option value="INACTIVE">
                      Inactive
                    </option>
                  </select>
                </div>

                <div className="carrier-form-group">
                  <label>Rating</label>

                  <input
                    type="number"
                    name="rating"
                    min="0"
                    max="5"
                    step="0.1"
                    value={form.rating}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <div className="carrier-modal-actions">

                <button
                  type="button"
                  className="carrier-cancel-button"
                  onClick={() =>
                    setShowModal(false)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="carrier-save-button"
                >
                  Add Carrier
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}