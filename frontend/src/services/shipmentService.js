import api from "./api";

export const bookShipment = (
  payload
) =>
  api.post(
    "/shipments",
    payload
  );

export const getShipments = () =>
  api.get("/shipments");

export const getMyShipments = () =>
  api.get("/shipments/my");

export const assignCarrierToShipment = (
  shipmentId,
  carrierId
) =>
  api.patch(
    `/shipments/${shipmentId}/assign`,
    {
      carrierId,
    }
  );

export const updateShipmentStatus = (
  shipmentId,
  status
) =>
  api.patch(
    `/shipments/${shipmentId}/status`,
    {
      status,
    }
  );