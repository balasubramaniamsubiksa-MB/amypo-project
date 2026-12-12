import api from "./api";

export const getAllWarehouses = () =>
  api.get("/warehouses");

export const getWarehouseById = (
  id
) =>
  api.get(
    `/warehouses/${id}`
  );

export const createWarehouse = (
  payload
) =>
  api.post(
    "/warehouses",
    payload
  );

export const deleteWarehouse = (
  id
) =>
  api.delete(
    `/warehouses/${id}`
  );

export const updateWarehouseCapacity = (
  id,
  maxCapacity
) =>
  api.patch(
    `/warehouses/${id}/capacity`,
    {
      maxCapacity,
    }
  );