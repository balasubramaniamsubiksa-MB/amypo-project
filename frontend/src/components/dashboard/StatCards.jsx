import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWarehouses } from "../../store/slices/warehouseSlice";
import { fetchCarriers } from "../../store/slices/carrierSlice";
import { fetchShipments } from "../../store/slices/shipmentSlice";

export default function StatCards() {
  const dispatch = useDispatch();
  const { role } = useSelector((state) => state.auth);
  const { items: warehouses } = useSelector((state) => state.warehouses);
  const { items: carriers } = useSelector((state) => state.carriers);
  const { items: shipments } = useSelector((state) => state.shipments);

  useEffect(() => {
    dispatch(fetchWarehouses());
    dispatch(fetchCarriers());
    if (["LOGISTICS_MANAGER", "DISPATCHER", "WAREHOUSE_SUPERVISOR"].includes(role)) {
      dispatch(fetchShipments());
    }
  }, [dispatch, role]);

  const activeCarriers = carriers.filter((c) => c.status === "ACTIVE").length;
  const pendingShipments = shipments.filter((s) => s.status === "PENDING").length;

  return (
    <div className="stat-cards">
      <div className="stat-card">
        <h3>{warehouses.length}</h3>
        <p>Warehouses</p>
      </div>
      <div className="stat-card">
        <h3>{activeCarriers}</h3>
        <p>Active Carriers</p>
      </div>
      <div className="stat-card">
        <h3>{shipments.length}</h3>
        <p>Total Shipments</p>
      </div>
      <div className="stat-card">
        <h3>{pendingShipments}</h3>
        <p>Pending Shipments</p>
      </div>
    </div>
  );
}