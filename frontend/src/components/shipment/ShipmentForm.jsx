import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { createShipment } from "../../store/slices/shipmentSlice";
import { fetchWarehouses } from "../../store/slices/warehouseSlice";

export default function ShipmentForm({
  onCancel,
  onSuccess,
}) {
  const dispatch = useDispatch();

  const {
    items: warehouses,
    status: warehouseStatus,
  } = useSelector(
    (state) => state.warehouses
  );

  const { error } = useSelector(
    (state) => state.shipments
  );

  const [form, setForm] = useState({
    description: "",
    weightKg: "",
    originWarehouseId: "",
    destinationWarehouseId: "",
  });

  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    dispatch(fetchWarehouses());
  }, [dispatch]);

  const handleChange = (event) => {
    const {
      name,
      value,
    } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormError("");
  };

  const validateForm = () => {
    if (!form.description.trim()) {
      return "Please enter shipment description.";
    }

    if (
      !form.weightKg ||
      Number(form.weightKg) <= 0
    ) {
      return "Please enter a valid shipment weight.";
    }

    if (!form.originWarehouseId) {
      return "Please select an origin warehouse.";
    }

    if (!form.destinationWarehouseId) {
      return "Please select a destination warehouse.";
    }

    if (
      form.originWarehouseId ===
      form.destinationWarehouseId
    ) {
      return (
        "Origin and destination warehouses " +
        "must be different."
      );
    }

    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) {
      return;
    }

    setFormError("");

    const validationError =
      validateForm();

    if (validationError) {
      setFormError(validationError);
      return;
    }

    setLoading(true);

    try {
      const response =
        await dispatch(
          createShipment({
            description:
              form.description.trim(),

            weightKg:
              Number(form.weightKg),

            originWarehouseId:
              Number(
                form.originWarehouseId
              ),

            destinationWarehouseId:
              Number(
                form.destinationWarehouseId
              ),
          })
        ).unwrap();

      const message =
        typeof response === "string"
          ? response
          : response?.message ||
            "Shipment booked successfully.";

      setForm({
        description: "",
        weightKg: "",
        originWarehouseId: "",
        destinationWarehouseId: "",
      });

      if (onSuccess) {
        onSuccess(message);
      }
    } catch (err) {
      const message =
        typeof err === "string"
          ? err
          : err?.error ||
            err?.message ||
            "Failed to book shipment.";

      setFormError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (loading) {
      return;
    }

    setFormError("");

    if (onCancel) {
      onCancel();
    }
  };

  const warehouseItems =
    Array.isArray(warehouses)
      ? warehouses
      : [];

  return (
    <div className="shipment-form-container">
      <h2>Book a Shipment</h2>

      {(formError || error) && (
        <div
          className="alert alert-danger"
          role="alert"
        >
          {formError || error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="shipment-form"
        noValidate
      >
        <div className="shipment-form-group">
          <label htmlFor="shipment-description">
            Shipment Description
          </label>

          <input
            id="shipment-description"
            name="description"
            type="text"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            maxLength={100}
            disabled={loading}
            required
          />
        </div>

        <div className="shipment-form-group">
          <label htmlFor="shipment-weight">
            Weight (kg)
          </label>

          <input
            id="shipment-weight"
            name="weightKg"
            type="number"
            min="0.1"
            step="0.1"
            placeholder="Weight (kg)"
            value={form.weightKg}
            onChange={handleChange}
            disabled={loading}
            required
          />
        </div>

        <div className="shipment-form-group">
          <label htmlFor="shipment-origin">
            Origin
          </label>

          <select
            id="shipment-origin"
            name="originWarehouseId"
            value={
              form.originWarehouseId
            }
            onChange={handleChange}
            disabled={
              loading ||
              warehouseStatus === "loading"
            }
            required
          >
            <option value="">
              Select origin warehouse
            </option>

            {warehouseItems.map(
              (warehouse) => (
                <option
                  key={warehouse.id}
                  value={warehouse.id}
                >
                  {warehouse.name}
                  {warehouse.location
                    ? ` - ${warehouse.location}`
                    : ""}
                </option>
              )
            )}
          </select>
        </div>

        <div className="shipment-form-group">
          <label htmlFor="shipment-destination">
            Destination
          </label>

          <select
            id="shipment-destination"
            name="destinationWarehouseId"
            value={
              form.destinationWarehouseId
            }
            onChange={handleChange}
            disabled={
              loading ||
              warehouseStatus === "loading"
            }
            required
          >
            <option value="">
              Select destination warehouse
            </option>

            {warehouseItems.map(
              (warehouse) => (
                <option
                  key={warehouse.id}
                  value={warehouse.id}
                >
                  {warehouse.name}
                  {warehouse.location
                    ? ` - ${warehouse.location}`
                    : ""}
                </option>
              )
            )}
          </select>
        </div>

        <div className="shipment-form-actions">
          <button
            type="button"
            onClick={handleCancel}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Booking..."
              : "Book Shipment"}
          </button>
        </div>
      </form>
    </div>
  );
}